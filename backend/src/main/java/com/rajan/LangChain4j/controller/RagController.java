package com.rajan.LangChain4j.controller;

import com.rajan.LangChain4j.service.DocumentIngestionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;

@RestController
@RequestMapping("/rag")
@RequiredArgsConstructor
public class RagController {

    private final DocumentIngestionService documentIngestionService;

    @PostMapping("/upload")
    public String upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam String department,
            @RequestParam String author,
            @RequestParam Integer versionNo,
            @RequestParam String effectiveDate,
            @RequestParam String sensitivity,
            @RequestParam String allowedRoles
    ) throws Exception {

        return documentIngestionService.uploadAndIngest(
                file,
                department,
                author,
                versionNo,
                LocalDate.parse(effectiveDate),
                sensitivity,
                allowedRoles
        );
    }

}