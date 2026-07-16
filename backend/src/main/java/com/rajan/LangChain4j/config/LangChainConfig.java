package com.rajan.LangChain4j.config;

import dev.langchain4j.model.chat.ChatModel;
import dev.langchain4j.model.chat.StreamingChatModel;
import dev.langchain4j.model.ollama.OllamaChatModel;
import dev.langchain4j.model.ollama.OllamaStreamingChatModel;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Duration;

@Configuration
public class LangChainConfig {

    @Value("${ollama.base-url}")
    private String baseUrl;

    @Value("${ollama.model-name}")
    private String modelName;

    @Value("${ollama.temperature}")
    private Double temperature;

    @Bean
    public ChatModel chatModel() {

        System.out.println("Using Ollama Model: " + modelName);
        System.out.println("Using Ollama URL: " + baseUrl);

        return OllamaChatModel.builder()
                .baseUrl(baseUrl)
                .modelName(modelName)
                .temperature(temperature)
                .timeout(Duration.ofSeconds(180))
                .build();
    }

    @Bean
    public StreamingChatModel streamingChatModel() {

        System.out.println("Using Streaming Ollama Model: " + modelName);
        System.out.println("Using Streaming Ollama URL: " + baseUrl);

        return OllamaStreamingChatModel.builder()
                .baseUrl(baseUrl)
                .modelName(modelName)
                .temperature(temperature)
                .timeout(Duration.ofSeconds(180))
                .think(true)
                .returnThinking(true)
                .build();
    }
}
