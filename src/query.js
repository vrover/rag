import { createEmbeddings } from "./indexing/createEmbeddings.js";
import { buildContext } from "./querying/buildContext.js";
import { generateResponse } from "./querying/generateResponse.js";
import { retrieveChunks } from "./querying/retrieveChunks.js";
import { retrieveBM25 } from "./retrieveBM25.js";
import { rrf } from "./rrf.js";

const query =
  "Where do the morning and evening river ceremonies in Varanasi take place?";

// Dense retrieval(Vector similarity search)
// BM25 (Term frequency, inverse document frequency, document length normalization)
const [vectorChunks, bm25Chunks] = await Promise.all([
  createEmbeddings([query]).then((embeddings) => retrieveChunks(embeddings[0])),
  retrieveBM25(query),
]);

// RRF (RECIPROCAL RANK FUSION)
const relevantChunks = rrf([vectorChunks, bm25Chunks], 3);

const context = buildContext(relevantChunks);
const response = await generateResponse(query, context);
console.log(response);
