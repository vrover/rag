# Qdrant points and upserts

Source: https://qdrant.tech/documentation/manage-data/points/

## Storing text chunks

A Qdrant point has an ID and can carry vectors and a payload. In a document search app, a point can represent a single chunk. Store its embedding as the vector and put the original passage and its source metadata in the payload. Fields such as `text`, `source_url`, and `chunk_index` are part of the application's data model.

## IDs and retries

Qdrant accepts unsigned 64-bit integer IDs and UUIDs. An upsert replaces an existing point with the same ID. To make retries safe, give each chunk a stable ID, such as a UUID derived from the document key and chunk index. A retry that generates a fresh ID for the same chunk creates another point.

## Batch ingestion

The upsert API accepts multiple points in a request. A loader can collect several chunk embeddings and their payloads, then write them in one call. If re-chunking a document produces fewer chunks, upserting the new ones leaves any old points whose IDs are omitted. Remove the obsolete points explicitly.
