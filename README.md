# Financial Data Assistant

## Overview
This project is an AI-powered financial data assistant that generates synthetic financial transactions, creates embeddings for semantic search, and provides an API to query financial data using natural language.

## Project Structure
```
financial-data-assistant/
├── data/
│   └── transactions.json
├── embeddings/
├── api/
│   ├── app.js
│   └── routes/
│       └── search.js
├── services/
│   ├── dataGenerator.js
│   ├── embeddingService.js
│   ├── vectorSearchService.js
│   └── summarizerService.js
├── config/
│   └── dbConfig.js
├── README.md
└── package.json
```

## Setup and Installation
1. Ensure Node.js is installed.
2. Run `npm install` to install dependencies.
3. Run `npm run generate-data` to generate synthetic transactions.
4. Run `npm run generate-embeddings` to create and store embeddings.
5. For summarization, set environment variable `OPENAI_API_KEY` with your OpenAI API key.
6. Run `npm start` to start the API server on port 3000.

## How to Generate Dummy Data
The dummy data is generated using Faker.js with realistic financial transaction details. Run `npm run generate-data`.

## API Endpoints
- **POST /api/search**
  - Body: `{ "query": "natural language query" }`
  - Response: `{ "transactions": [array of top 5-10 matching transactions], "summary": "optional AI summary" }`

## Example Queries and Outputs
- Query: "Show my top 5 expenses in September"
  - Response: List of relevant debit transactions from September, sorted by amount.

- Query: "What’s my biggest expense in August?"
  - Response: The highest amount debit transaction in August.

## Model & DB Configuration
- Embedding Model: HuggingFace all-MiniLM-L6-v2 via @xenova/transformers
- Vector DB: Chroma (local)
- LLM for Summarization: OpenAI GPT-4 (optional)

## Testing
Use Postman or curl:
```
curl -X POST http://localhost:3000/api/search -H "Content-Type: application/json" -d '{"query":"Show all UPI transactions above ₹1000"}'
