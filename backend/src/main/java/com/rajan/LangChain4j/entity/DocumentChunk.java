package com.rajan.LangChain4j.entity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "document_chunks")
@Getter
@Setter
public class DocumentChunk {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String documentName;
    private Integer versionNo;
    private Boolean active;

    private String department;
    private String author;
    private LocalDate effectiveDate;

    // PUBLIC, INTERNAL, CONFIDENTIAL, RESTRICTED
    private String sensitivity;

    // Example: EMPLOYEE,HR,FINANCE,MD,CEO
    private String allowedRoles;

    private Integer chunkIndex;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String content;

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String embedding;
}