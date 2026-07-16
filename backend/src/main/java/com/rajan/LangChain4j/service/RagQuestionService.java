package com.rajan.LangChain4j.service;

import com.rajan.LangChain4j.entity.DocumentChunk;
import com.rajan.LangChain4j.repository.DocumentChunkRepository;
import dev.langchain4j.data.embedding.Embedding;
import dev.langchain4j.model.chat.ChatModel;
import dev.langchain4j.model.embedding.EmbeddingModel;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RagQuestionService {

    private final DocumentChunkRepository repository;
    private final EmbeddingModel embeddingModel;
    private final ChatModel chatModel;

    public String ask(String question, String userRole) {

        List<DocumentChunk> chunks = repository.findAllowedChunks(userRole);

        if (chunks.isEmpty()) {
            return "You are not authorized to access this information.";
        }

        Embedding queryEmbedding = embeddingModel.embed(question).content();
        float[] queryVector = queryEmbedding.vector();

        List<ScoredChunk> topChunks = chunks.stream()
                .map(chunk -> new ScoredChunk(
                        chunk,
                        cosineSimilarity(queryVector, fromCsv(chunk.getEmbedding()))
                ))
                .sorted(Comparator.comparingDouble(ScoredChunk::score).reversed())
                .limit(3)
                .toList();

        if (topChunks.isEmpty() || topChunks.get(0).score() < 0.15) {
            return "I don't know from the uploaded document.";
        }

        StringBuilder context = new StringBuilder();

        for (ScoredChunk scored : topChunks) {
            DocumentChunk chunk = scored.chunk();

            context.append("Document: ").append(chunk.getDocumentName()).append("\n")
                    .append("Department: ").append(chunk.getDepartment()).append("\n")
                    .append("Sensitivity: ").append(chunk.getSensitivity()).append("\n")
                    .append("Allowed Roles: ").append(chunk.getAllowedRoles()).append("\n")
                    .append("Content: ").append(chunk.getContent()).append("\n\n");
        }

        String prompt = """
            You are a secure enterprise document assistant.

            Answer using only the authorized context below.

            If the context does not contain the answer, say:
            I don't know from the uploaded document.

            Authorized Context:
            %s

            User Question:
            %s
            """.formatted(context, question);

        return chatModel.chat(prompt);
    }

    private float[] fromCsv(String csv) {
        String[] parts = csv.split(",");
        float[] vector = new float[parts.length];

        for (int i = 0; i < parts.length; i++) {
            vector[i] = Float.parseFloat(parts[i].trim());
        }

        return vector;
    }

    private double cosineSimilarity(float[] a, float[] b) {
        if (a.length == 0 || b.length == 0 || a.length != b.length) {
            return 0.0;
        }

        double dot = 0;
        double normA = 0;
        double normB = 0;

        for (int i = 0; i < a.length; i++) {
            dot += a[i] * b[i];
            normA += a[i] * a[i];
            normB += b[i] * b[i];
        }

        return dot / (Math.sqrt(normA) * Math.sqrt(normB));
    }

    private record ScoredChunk(DocumentChunk chunk, double score) {}
}