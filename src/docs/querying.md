# Retrieving chunks with the Qdrant Query API

Source: https://api.qdrant.tech/api-reference/search/query-points/

## Ranking candidate chunks

For basic vector search, pass the question's embedding to the `query` field. Use the same embedding model for the indexed chunks and the question so the vectors can be compared in the same space. When searching a named vector, set `using` to the name of that vector.

## Controlling result count

Set `limit` to cap the number of results. A `filter` can rule out points by metadata, and `score_threshold` can rule out points that fail the similarity cutoff for the configured distance metric. Either can leave the response with fewer points than the requested limit.

## Returning passage text and source

The Query Points API omits payloads by default. Set `with_payload: true` to include stored payload fields or request selected fields by name. A RAG app can request the passage text and source URL, then use the text as context for the model and the URL to cite the documentation. The original vectors can stay out of the response.
