# Qdrant collections and vector dimensions

Source: https://qdrant.tech/documentation/manage-data/collections/

## Collection configuration

A collection is the set of points Qdrant searches. For a collection with one dense vector per point, its vector configuration specifies the number of values in each vector and the distance metric used for comparison. Choose the size based on the embedding model's output. If the model emits vectors with 384 values, configure the collection with `size: 384`.

## Distance metrics

Qdrant supports `Cosine`, `Dot`, `Euclid`, and `Manhattan`. The right metric depends on how the embedding model was trained. With cosine distance, Qdrant normalizes vectors as they are stored and uses the dot product of normalized vectors to compute similarity.

## Named vectors

A point can hold multiple vectors in separately configured named vector spaces. Each named vector has its own dimensionality and distance metric. For example, one point could represent an article whose body and accompanying image are embedded by two different models.
