# Context, memory, and retrieval

**Question:** What information should the model see, and how do we find it?

## Topics
- [ ] Context engineering and prompt assembly
- [ ] Embeddings and semantic similarity
- [ ] Retrieval-augmented generation (RAG)
- [ ] Chunking, metadata, ranking, and reranking
- [ ] Conversation memory versus external knowledge
- [ ] Context compression and freshness
- [ ] Retrieval evaluation and citation grounding

## Mental model
The context window is working memory, not a database. Retrieval selects candidate information; the application still has to decide what is relevant, current, authorized, and worth placing in the prompt.
