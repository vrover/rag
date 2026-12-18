import { VECTOR_DB_COLLECTION_NAME } from "../config.js";
import { qdrantClient } from "../qdrantClient.js";

export const retrieveChunks = async (queryEmbedding) => {
  const results = await qdrantClient.query(VECTOR_DB_COLLECTION_NAME, {
    query: queryEmbedding,
    with_payload: true,
    limit: 3,
  });
  return results.points;
};
