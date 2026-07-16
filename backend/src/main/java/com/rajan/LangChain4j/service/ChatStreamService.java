package com.rajan.LangChain4j.service;

import com.rajan.LangChain4j.dto.response.StreamChatEvent;
import dev.langchain4j.service.TokenStream;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.concurrent.CompletableFuture;

@Service
@RequiredArgsConstructor
public class ChatStreamService {

    private static final long STREAM_TIMEOUT_MS = 180_000L;

    private final StreamingAssistant streamingAssistant;

    public SseEmitter stream(String message) {
        SseEmitter emitter = new SseEmitter(STREAM_TIMEOUT_MS);
        TokenStream tokenStream = streamingAssistant.chat(message);

        tokenStream
                .onPartialThinking(partialThinking ->
                        send(emitter, "thinking", StreamChatEvent.thinking(partialThinking.text())))
                .beforeToolExecution(toolExecution ->
                        send(emitter, "tool", StreamChatEvent.tool("Using tool: " + toolExecution.request().name())))
                .onToolExecuted(toolExecution ->
                        send(emitter, "tool", StreamChatEvent.tool("Tool completed: " + toolExecution.request().name())))
                .onPartialResponse(token ->
                        send(emitter, "token", StreamChatEvent.token(token)))
                .onCompleteResponse(response -> {
                    String answer = response.aiMessage() == null ? "" : response.aiMessage().text();
                    send(emitter, "complete", StreamChatEvent.complete(answer));
                    emitter.complete();
                })
                .onError(error -> {
                    send(emitter, "stream-error", StreamChatEvent.error(readableError(error)));
                    emitter.completeWithError(error);
                });

        CompletableFuture.runAsync(tokenStream::start);
        return emitter;
    }

    private void send(SseEmitter emitter, String eventName, StreamChatEvent event) {
        try {
            emitter.send(SseEmitter.event().name(eventName).data(event));
        } catch (IOException exception) {
            emitter.completeWithError(exception);
        }
    }

    private String readableError(Throwable error) {
        return error.getMessage() == null ? "Streaming response failed." : error.getMessage();
    }
}
