export const chunkDocument = (data) => {
  return data
    .trim()
    .split(/(?=^## )/m)
    .filter((chunk) => chunk.startsWith("## "))
    .map((chunk) => chunk.trim());
};
