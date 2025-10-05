import express from 'express';
const router = express.Router();
import { search } from '../../services/vectorSearchService.js';
import { summarize } from '../../services/summarizerService.js';

router.post('/search', async (req, res) => {
  const { query } = req.body;
  try {
    const transactions = await search(query);
    let summary = '';
    if (process.env.OPENAI_API_KEY) {
      summary = await summarize(transactions, query);
    }
    res.json({ transactions, summary });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Added GET endpoint for testing in browser or curl with query param
router.get('/search', async (req, res) => {
  let { query } = req.query;
  if (!query) {
    query = "Show my top 5 expenses"; // Default query for testing
  }
  try {
    const transactions = await search(query);
    let summary = '';
    if (process.env.OPENAI_API_KEY) {
      summary = await summarize(transactions, query);
    }
    res.json({ transactions, summary });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
