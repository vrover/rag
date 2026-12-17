# Qdrant metadata filtering

Source: https://qdrant.tech/documentation/search/filtering/

## Semantic search with exact constraints

A Qdrant query can apply conditions to the stored payload and point IDs. For a documentation assistant, vector similarity can match the meaning of a question while a payload filter limits eligible results to a specific product, language, or documentation version. The application must populate that metadata during ingestion.

## Combining conditions

Put required conditions in `must` so every condition has to pass. Use `should` if at least one listed condition has to pass. Use `must_not` to exclude points that match any of its conditions. For example, a query can require `language = en` and `version = v2` by placing both field matches in `must`.

## Payload indexes

For better filter performance, Qdrant recommends creating payload indexes on fields that will appear in filters. Creating those indexes before ingestion gives Qdrant the best opportunity to optimize filtered searches. Use a keyword payload index for exact values such as a short version string.
