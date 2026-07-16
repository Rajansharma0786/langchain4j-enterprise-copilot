package com.rajan.LangChain4j.service;

import com.rajan.LangChain4j.entity.DocumentChunk;
import com.rajan.LangChain4j.repository.DocumentChunkRepository;
import dev.langchain4j.data.embedding.Embedding;
import dev.langchain4j.model.embedding.EmbeddingModel;
import lombok.RequiredArgsConstructor;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DocumentIngestionService {
    private final DocumentChunkRepository repository;
    private final EmbeddingModel embeddingModel;

    @Transactional
    public String uploadAndIngest(
            MultipartFile file,
            String department,
            String author,
            Integer versionNo,
            LocalDate effectiveDate,
            String sensitivity,
            String allowedRoles
    ) throws Exception {

        String documentName = file.getOriginalFilename();

        repository.deactivateOldVersions(documentName);

        String text = extractText(file);
        List<String> chunks = splitText(text, 800);

        int index = 0;

        for (String chunk : chunks) {

            Embedding embedding = embeddingModel.embed(chunk).content();
            float[] vector = embedding.vector();

            DocumentChunk documentChunk = new DocumentChunk();
            documentChunk.setDocumentName(documentName);
            documentChunk.setVersionNo(versionNo);
            documentChunk.setActive(true);
            documentChunk.setDepartment(department);
            documentChunk.setAuthor(author);
            documentChunk.setEffectiveDate(effectiveDate);
            documentChunk.setSensitivity(sensitivity);
            documentChunk.setAllowedRoles(allowedRoles);
            documentChunk.setChunkIndex(index++);
            documentChunk.setContent(chunk);
            documentChunk.setEmbedding(toCsv(vector));

            repository.save(documentChunk);
        }

        return "Document uploaded successfully. Chunks: " + chunks.size();
    }

    private String extractText(MultipartFile file) throws Exception {
        String filename = file.getOriginalFilename();
        if (filename != null && filename.toLowerCase().endsWith(".pdf")) {
            try (PDDocument document = Loader.loadPDF(file.getBytes())) {
                return new PDFTextStripper().getText(document);
            }
        }
        return new String(file.getBytes(), StandardCharsets.UTF_8);
    }

    private List<String> splitText(String text, int chunkSize) {
        List<String> chunks = new ArrayList<>();
        String cleanedText = text.replace("\r", " ").replace("\n", " ").replaceAll("\\s+", " ").trim();
        for (int i = 0; i < cleanedText.length(); i += chunkSize) {
            chunks.add(cleanedText.substring(i, Math.min(cleanedText.length(), i + chunkSize)));
        }
        return chunks;
    }

    private String toCsv(float[] vector) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < vector.length; i++) {
            if (i > 0) sb.append(",");
            sb.append(vector[i]);
        }
        return sb.toString();
    }

    private String preview(String text) {
        return text.length() <= 500 ? text : text.substring(0, 500) + "...";
    }
}