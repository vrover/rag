export const buildContext = (chunks) => {
  return chunks
    .map(
      (chunk, i) =>
        `File: ${chunk.payload.filePath} - paragraph ${chunk.payload.paragraphIndex} : ${chunk.payload.text}`,
    )
    .join("\n\n");
};
