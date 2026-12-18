import { loadDocument } from "./indexing/loadDocument.js";
import { chunkDocument } from "./indexing/chunkDocument.js";
import { createEmbeddings } from "./indexing/createEmbeddings.js";
import { storeEmbeddings } from "./indexing/storeEmbeddings.js";
import { SOURCE_DOCS_FILE_PATHS } from "./config.js";
import "dotenv/config";

const indexing = async (filePath) => {
  const data = await loadDocument(filePath);

  const chunks = chunkDocument(data);
  const embeddings = await createEmbeddings(chunks);
  await storeEmbeddings(chunks, embeddings, filePath);
};

for (const filePath of SOURCE_DOCS_FILE_PATHS) {
  await indexing(filePath);
}
