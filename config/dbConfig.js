// Simple in-memory vector store for demo
let embeddingsData = [];

export function saveEmbeddings(data) {
  embeddingsData = data;
}

export function getEmbeddings() {
  return embeddingsData;
}
