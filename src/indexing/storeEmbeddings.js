import { QdrantClient } from "@qdrant/js-client-rest";
import { randomUUID } from "node:crypto";
import "dotenv/config";
const qdrant = new QdrantClient({
  url: process.env.QDRANT_ENDPOINT,
  apiKey: process.env.QDRANT_API_KEY,
});

await qdrant.createCollection("qdrant-spec", {
  vectors: { size: 1536, distance: "Cosine" },
});

export const storeEmbeddings = async (chunks, embeddings, filePath) => {
  const points = chunks.map((chunk, i) => {
    return {
      id: randomUUID(),
      vector: embeddings[i],
      payload: {
        text: chunk,
        paragraphIndex: i + 1,
        filePath,
      },
    };
  });
  await qdrant.upsert("qdrant-spec", { points });
};
