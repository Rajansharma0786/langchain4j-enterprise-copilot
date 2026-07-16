package com.rajan.LangChain4j.controller;

import com.rajan.LangChain4j.service.Assistant;
import com.rajan.LangChain4j.service.SpeechToTextService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/voice")
@RequiredArgsConstructor
public class VoiceController {

    private final SpeechToTextService speechToTextService;
    private final Assistant assistant;

    @PostMapping("/audio")
    public String audioChat(@RequestParam("file") MultipartFile file) {

        String text = speechToTextService.transcribe(file);

        System.out.println("TRANSCRIBED TEXT = " + text);

        return assistant.chat(text);
    }
}