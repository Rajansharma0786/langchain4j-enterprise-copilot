package com.rajan.LangChain4j.config;

import com.rajan.LangChain4j.service.Assistant;
import com.rajan.LangChain4j.service.StreamingAssistant;
import com.rajan.LangChain4j.tools.DocumentTools;
import com.rajan.LangChain4j.tools.OrderTools;
import com.rajan.LangChain4j.tools.ProductTools;
import dev.langchain4j.memory.chat.MessageWindowChatMemory;
import dev.langchain4j.model.chat.ChatModel;
import dev.langchain4j.model.chat.StreamingChatModel;
import dev.langchain4j.service.AiServices;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class AiServiceConfig {

    @Bean
    public Assistant assistant(
            ChatModel chatModel,
            OrderTools orderTools,
            ProductTools productTools,
            DocumentTools documentTools
    ) {

        System.out.println("ORDER TOOL REGISTERED = " + orderTools.getClass().getName());
        System.out.println("PRODUCT TOOL REGISTERED = " + productTools.getClass().getName());

        return AiServices.builder(Assistant.class)
                .chatModel(chatModel)
                .tools(orderTools, productTools,documentTools)
                .chatMemory(MessageWindowChatMemory.withMaxMessages(10))
                .build();
    }

    @Bean
    public StreamingAssistant streamingAssistant(
            StreamingChatModel streamingChatModel,
            OrderTools orderTools,
            ProductTools productTools,
            DocumentTools documentTools
    ) {

        System.out.println("STREAMING ORDER TOOL REGISTERED = " + orderTools.getClass().getName());
        System.out.println("STREAMING PRODUCT TOOL REGISTERED = " + productTools.getClass().getName());

        return AiServices.builder(StreamingAssistant.class)
                .streamingChatModel(streamingChatModel)
                .tools(orderTools, productTools, documentTools)
                .chatMemory(MessageWindowChatMemory.withMaxMessages(10))
                .build();
    }
}
