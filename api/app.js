import express from 'express';
import searchRouter from './routes/search.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', searchRouter);

app.listen(PORT, () => {
  console.log(`Financial Data Assistant API running on port ${PORT}`);
});
