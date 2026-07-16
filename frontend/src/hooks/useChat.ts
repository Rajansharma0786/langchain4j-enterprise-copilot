import { useState } from "react";
import { chatApi } from "@/services/chatApi";

export interface ChatMessageModel {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  thinking?: string;
  toolEvents?: string[];
  isStreaming?: boolean;
  isError?: boolean;
}

export function useChat() {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessageModel[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello, I am Altruist AI. Ask me about HR, IT, LMS, product, order, or secure enterprise documents.",
      createdAt: new Date().toISOString()
    }
  ]);

  function sendMessage(content: string, selectedRole?: string) {
    const trimmed = content.trim();
    if (!trimmed || isLoading) return;
    const message = selectedRole ? `[Role: ${selectedRole}] ${trimmed}` : trimmed;
    const assistantId = crypto.randomUUID();

    setMessages((current) => [
      ...current,
      { id: crypto.randomUUID(), role: "user", content: trimmed, createdAt: new Date().toISOString() },
      { id: assistantId, role: "assistant", content: "", thinking: "", toolEvents: [], isStreaming: true, createdAt: new Date().toISOString() }
    ]);
    setIsLoading(true);

    chatApi
      .askStream(message, {
        onThinking: (thinking) => {
          setMessages((current) =>
            current.map((item) => (item.id === assistantId ? { ...item, thinking: `${item.thinking || ""}${thinking}` } : item))
          );
        },
        onTool: (toolEvent) => {
          setMessages((current) =>
            current.map((item) =>
              item.id === assistantId ? { ...item, toolEvents: [...(item.toolEvents || []), toolEvent] } : item
            )
          );
        },
        onToken: (token) => {
          setMessages((current) =>
            current.map((item) => (item.id === assistantId ? { ...item, content: `${item.content}${token}` } : item))
          );
        },
        onComplete: (answer) => {
          setMessages((current) =>
            current.map((item) => (item.id === assistantId ? { ...item, content: answer || item.content, isStreaming: false } : item))
          );
        },
        onError: (error) => {
          setMessages((current) =>
            current.map((item) => (item.id === assistantId ? { ...item, content: error, isStreaming: false, isError: true } : item))
          );
        }
      })
      .finally(() => setIsLoading(false));
  }

  return { messages, sendMessage, isLoading };
}
