import { geminiClient } from "../geminiClient.js";

export const createEmbeddings = async (chunks) => {
  const response = await geminiClient.embeddings.create({
    model: "gemini-embedding-2",
    input: chunks,
    encoding_format: "float",
    dimensions: 1536,
  });

  return response.data.map((e) => e.embedding);
};
