import { loadDocument } from "./indexing/loadDocument.js";
import { chunkDocument } from "./indexing/chunkDocument.js";
import { createEmbeddings } from "./indexing/createEmbeddings.js";
import { storeEmbeddings } from "./indexing/storeEmbeddings.js";

const filePath = new URL("./docs/collections.md", import.meta.url);

const data = await loadDocument(filePath);

const chunks = chunkDocument(data);
const embeddings = await createEmbeddings(chunks);
await storeEmbeddings(chunks, embeddings, filePath);
