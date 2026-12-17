# RAG Basics

A Node.js demo of retrieval-augmented generation (RAG) over Markdown notes about Qdrant. Gemini generates the embeddings and the final answer. Qdrant stores the document chunks and retrieves the ones most relevant to the question.

## Setup

You need Node.js 22 or later, a [Gemini API key](https://aistudio.google.com/apikey), and a Qdrant instance. For a hosted instance, get the cluster URL and an API key with write access from [Qdrant Cloud](https://cloud.qdrant.io/).

Create `src/.env` with your own values.

```dotenv
GEMINI_API_KEY=your_gemini_api_key
QDRANT_ENDPOINT=https://your-qdrant-instance
QDRANT_API_KEY=your_qdrant_api_key
```

## Index the sample document

```powershell
node  src/index.js
```

The script splits [collections.md](src/docs/collections.md) at Markdown section headings and stores 1,536-dimensional `gemini-embedding-2` vectors and their source text in the `qdrant-spec` collection. Run this step once for the demo. Each successful indexing run assigns new point IDs, so reruns can store duplicate chunks.

## Ask a question

```powershell
node src/query.js
```

The sample asks “What is a collection?” It embeds the question, retrieves the two closest chunks from Qdrant, and sends them to `gemini-3.5-flash-lite` to generate an answer. Edit `query` in [src/query.js](src/query.js) to try another question about the sample document.
