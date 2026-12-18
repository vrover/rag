import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

export const qdrantClient = new QdrantClient({
  url: process.env.QDRANT_ENDPOINT,
  apiKey: process.env.QDRANT_API_KEY,
});
