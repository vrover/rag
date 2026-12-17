import { createEmbeddings } from "./indexing/createEmbeddings.js";
import { buildContext } from "./querying/buildContext.js";
import { generateResponse } from "./querying/generateResponse.js";
import { retrieveChunks } from "./querying/retrieveChunks.js";

const query = "What is a collection?";

const embeddings = await createEmbeddings([query]);

const relevantChunks = await retrieveChunks(embeddings[0]);
const context = buildContext(relevantChunks.points);
const response = await generateResponse(query, context);
console.log(response);
