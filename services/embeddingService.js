import fs from 'fs';
import faiss from 'faiss-node';
import path from 'path';

async function generateEmbeddings() {
  const { pipeline } = await import('@xenova/transformers');
  const extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');

  const txns = JSON.parse(fs.readFileSync('./data/transactions.json', 'utf-8'));

  const texts = txns.map(txn => {
    const sign = txn.type === 'Credit' ? 'Credit' : 'Debit';
    return `${sign} of ₹${txn.amount} on ${txn.date} for ${txn.description} under ${txn.category} category.`;
  });

  const embeddings = [];
  for (const text of texts) {
    const output = await extractor(text, { pooling: 'mean', normalize: true });
    const embedding = Array.from(output.data); // Get the full embedding vector
    embeddings.push(embedding);
  }

  // Save embeddings and metadatas to JSON for search service
  const embeddingsDir = path.join(process.cwd(), 'embeddings');
  if (!fs.existsSync(embeddingsDir)) fs.mkdirSync(embeddingsDir, { recursive: true });
  fs.writeFileSync(path.join(embeddingsDir, 'index.json'), JSON.stringify({ embeddings, metadatas: txns }, null, 2));

  console.log('Embeddings generated and stored.');
}

generateEmbeddings().catch(console.error);