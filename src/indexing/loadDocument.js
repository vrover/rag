import { readFile } from "node:fs/promises";

export const loadDocument = async (filePath) => {
  return await readFile(filePath, "utf8");
};
