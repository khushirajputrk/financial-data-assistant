import { pipeline } from '@xenova/transformers';
import fs from 'fs';
import path from 'path';

function cosineSimilarity(a, b) {
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const normA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const normB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dot / (normA * normB);
}

async function search(query, n = 5) {
  const extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
  const queryEmbedding = await extractor(query, { pooling: 'mean', normalize: true });
  const qEmb = Array.from(queryEmbedding.data);

  // Load embeddings and metadata from the JSON file
  const embeddingsPath = path.join(process.cwd(), 'embeddings', 'index.json');
  if (!fs.existsSync(embeddingsPath)) {
    throw new Error('Embeddings not found. Please run npm run generate-embeddings first.');
  }
  const embeddingsData = JSON.parse(fs.readFileSync(embeddingsPath, 'utf-8'));

  const similarities = embeddingsData.embeddings.map((emb, i) => ({ sim: cosineSimilarity(qEmb, emb), index: i }));
  similarities.sort((a, b) => b.sim - a.sim);
  const top = similarities.slice(0, n).map(s => embeddingsData.metadatas[s.index]);
  return top;
}

export { search };
