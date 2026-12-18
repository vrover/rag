import { randomUUID } from "node:crypto";
import { DIMENSIONS, VECTOR_DB_COLLECTION_NAME } from "../config.js";
import { qdrantClient } from "../qdrantClient.js";

await qdrantClient.createCollection(VECTOR_DB_COLLECTION_NAME, {
  vectors: { size: DIMENSIONS, distance: "Cosine" },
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
  await qdrantClient.upsert(VECTOR_DB_COLLECTION_NAME, { points });
};
