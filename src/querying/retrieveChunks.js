import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const client = new QdrantClient({
  url: process.env.QDRANT_ENDPOINT,
  apiKey: process.env.QDRANT_API_KEY,
});

export const retrieveChunks = async (queryEmbedding) => {
  const results = await client.query("qdrant-spec", {
    query: queryEmbedding,
    with_payload: true,
    limit: 2,
  });
  return results;
};
