package com.rajan.LangChain4j.repository;

import com.rajan.LangChain4j.entity.DocumentChunk;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public interface DocumentChunkRepository extends JpaRepository<DocumentChunk, Long> {

    List<DocumentChunk> findByActiveTrue();

    List<DocumentChunk> findByDocumentNameAndActiveTrue(String documentName);

    List<DocumentChunk> findByDocumentNameAndVersionNo(String documentName, Integer versionNo);

    List<DocumentChunk> findByDocumentNameOrderByVersionNoDesc(String documentName);

    @Modifying
    @Transactional
    @Query("UPDATE DocumentChunk d SET d.active = false WHERE d.documentName = :documentName ")
    void deactivateOldVersions(@Param("documentName") String documentName);

    @Query("""
        SELECT d FROM DocumentChunk d
        WHERE d.active = true
        AND (
            d.allowedRoles LIKE CONCAT('%', :role, '%')
            OR d.sensitivity = 'PUBLIC'
        )
    """)
    List<DocumentChunk> findAllowedChunks(@Param("role") String role);
}