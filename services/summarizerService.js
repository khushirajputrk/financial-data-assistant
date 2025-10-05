import OpenAI from 'openai';

async function summarize(transactions, query) {
  if (!process.env.OPENAI_API_KEY) return 'Summary not available.';

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const prompt = `Summarize the following transactions based on the query: "${query}". Provide a brief summary of the expenses or insights.`;
  const txnText = transactions.map(t => `${t.description} - ₹${t.amount} - ${t.date}`).join('\n');
  const fullPrompt = `${prompt}\n\nTransactions:\n${txnText}`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: fullPrompt }],
    });
    return response.choices[0].message.content;
  } catch (error) {
    console.error('Summarization failed:', error);
    return 'Summary not available.';
  }
}

export { summarize };
