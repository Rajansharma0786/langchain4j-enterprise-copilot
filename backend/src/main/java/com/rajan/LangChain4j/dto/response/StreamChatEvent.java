package com.rajan.LangChain4j.dto.response;

import java.time.Instant;

public record StreamChatEvent(
        String type,
        String content,
        Instant timestamp
) {
    public static StreamChatEvent thinking(String content) {
        return new StreamChatEvent("thinking", content, Instant.now());
    }

    public static StreamChatEvent token(String content) {
        return new StreamChatEvent("token", content, Instant.now());
    }

    public static StreamChatEvent tool(String content) {
        return new StreamChatEvent("tool", content, Instant.now());
    }

    public static StreamChatEvent complete(String content) {
        return new StreamChatEvent("complete", content, Instant.now());
    }

    public static StreamChatEvent error(String content) {
        return new StreamChatEvent("error", content, Instant.now());
    }
}
