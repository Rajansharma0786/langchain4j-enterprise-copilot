package com.rajan.LangChain4j.config;

import com.rajan.LangChain4j.entity.DocumentChunk;
import com.rajan.LangChain4j.repository.DocumentChunkRepository;
import dev.langchain4j.data.embedding.Embedding;
import dev.langchain4j.data.segment.TextSegment;
import dev.langchain4j.model.embedding.EmbeddingModel;
import dev.langchain4j.rag.content.retriever.ContentRetriever;
import dev.langchain4j.rag.content.retriever.EmbeddingStoreContentRetriever;
import dev.langchain4j.store.embedding.inmemory.InMemoryEmbeddingStore;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@RequiredArgsConstructor
public class RagRetrieverConfig {
    private final DocumentChunkRepository repository;
    private final EmbeddingModel embeddingModel;

    @Bean
    public ContentRetriever contentRetriever() {
        InMemoryEmbeddingStore<TextSegment> store = new InMemoryEmbeddingStore<>();
        for (DocumentChunk chunk : repository.findByActiveTrue()) {
            if (chunk.getEmbedding() == null || chunk.getEmbedding().isBlank()) {
                continue;
            }
            TextSegment segment = TextSegment.from("Document: %s Version: %s Active: %s Department: %s Author: %s Effective Date: %s Content: %s ".formatted(chunk.getDocumentName(), chunk.getVersionNo(), chunk.getActive(), chunk.getDepartment(), chunk.getAuthor(), chunk.getEffectiveDate(), chunk.getContent()));
            Embedding embedding = new Embedding(fromCsv(chunk.getEmbedding()));
            store.add(embedding, segment);
        }
        return EmbeddingStoreContentRetriever.builder().embeddingStore(store).embeddingModel(embeddingModel).maxResults(3).minScore(0.15).build();
    }

    private float[] fromCsv(String csv) {
        String[] parts = csv.split(",");
        float[] vector = new float[parts.length];
        for (int i = 0; i < parts.length; i++) {
            vector[i] = Float.parseFloat(parts[i].trim());
        }
        return vector;
    }
}
