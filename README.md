# India Travel Guide · Hybrid RAG

A Node.js retrieval-augmented generation (RAG) demo that answers questions about Agra, Delhi, Jaipur, Udaipur, and Varanasi. It combines Qdrant vector search and local BM25 keyword search, then uses Gemini to answer from the retrieved passages.

## How it works

1. **Indexing** splits the five [travel guides](src/docs/india-travel) into 45 Markdown sections. It embeds each section with `gemini-embedding-2` and stores the 1,536-dimensional vector, passage text, source path, and section number in the `india-travel-guide` Qdrant collection.
2. **Retrieval** runs two searches in parallel. Qdrant ranks passages by cosine similarity to the embedded question. Local BM25 ranks passages from the Markdown files by matching query terms. Each branch returns up to three candidates.
3. **Fusion** uses reciprocal rank fusion (RRF) to combine the two lists. It identifies shared passages by file path and section number, sums their rank contributions, and keeps the top three passages.
4. **Generation** sends those passages to `gemini-3.5-flash-lite`. The prompt asks it to answer from the passages and cite the source file and section number.

## Setup

You need Node.js 22 or later, a [Gemini API key](https://aistudio.google.com/apikey), and a Qdrant instance. For a hosted instance, get the cluster URL and an API key with write access from [Qdrant Cloud](https://cloud.qdrant.io/).

Create `src/.env` with your own values.

```dotenv
GEMINI_API_KEY=your_gemini_api_key
QDRANT_ENDPOINT=https://your-qdrant-instance
QDRANT_API_KEY=your_qdrant_api_key
```

## Index the travel guides

From the project root, run the indexer against a fresh collection before asking questions.

```sh
node src/index.js
```

The indexer creates the collection and assigns new UUIDs to the chunks. Use a fresh collection name in [src/config.js](src/config.js) for a clean rebuild.

## Ask a question

Edit the `query` constant in [src/query.js](src/query.js), then run this command from the project root.

```sh
node src/query.js
```

## Sample queries

| What to test        | Query                                                                      | Expected evidence                                                                                             |
| ------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Semantic match      | Where in Jaipur could royal women watch street life from behind a screen?  | **Hawa Mahal**, whose latticed windows screened people from view.                                             |
| Semantic match      | Where can I see Agra's famous marble monument from the opposite riverbank? | **Mehtab Bagh**, across the Yamuna from the Taj Mahal.                                                        |
| Exact term          | Buland Darwaza                                                             | **Fatehpur Sikri**, which contains the gateway.                                                               |
| Code and intent     | My ticket says AGC. Is that the station beside Agra Fort?                  | **Agra — Arriving by train**, which distinguishes Agra Cantonment (AGC) from Agra Fort station.               |
| Shared name         | What were the instruments at Jantar Mantar near Connaught Place used for?  | **Delhi — Jantar Mantar**, where masonry instruments were used for astronomical observations.                 |
| Multiple passages   | Where do the morning and evening river ceremonies in Varanasi take place?  | **Assi Ghat** for the morning programme and **Dashashwamedh Ghat** for the evening Ganga Aarti.               |
| Missing information | How much does a Lake Pichola boat ride cost today?                         | The **Lake Pichola** passage describes boat rides. The answer should say that the guides lack current prices. |

To compare retrieval, inspect the passage headings in `vectorChunks`, `bm25Chunks`, and `relevantChunks` in [src/query.js](src/query.js). Check which branch finds the expected passage and where it ranks after fusion.
