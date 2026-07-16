import { getBackendBaseUrl, apiClient, normalizeResponse } from "@/services/apiClient";
import { StreamChatEvent } from "@/types/api";

export const chatApi = {
  async ask(message: string) {
    const { data } = await apiClient.get("/chat", { params: { message } });
    return normalizeResponse(data);
  },
  askStream(
    message: string,
    callbacks: {
      onToken: (token: string) => void;
      onThinking?: (thinking: string) => void;
      onTool?: (toolEvent: string) => void;
      onComplete?: (answer: string) => void;
      onError?: (error: string) => void;
    }
  ) {
    const baseUrl = getBackendBaseUrl().replace(/\/$/, "");
    const url = `${baseUrl}/chat/stream?message=${encodeURIComponent(message)}`;

    return new Promise<string>((resolve, reject) => {
      const eventSource = new EventSource(url);
      let finalAnswer = "";
      let closedByServer = false;

      const parse = (event: MessageEvent<string>) => JSON.parse(event.data) as StreamChatEvent;

      eventSource.addEventListener("thinking", (event) => {
        const data = parse(event as MessageEvent<string>);
        callbacks.onThinking?.(data.content);
      });

      eventSource.addEventListener("tool", (event) => {
        const data = parse(event as MessageEvent<string>);
        callbacks.onTool?.(data.content);
      });

      eventSource.addEventListener("token", (event) => {
        const data = parse(event as MessageEvent<string>);
        finalAnswer += data.content;
        callbacks.onToken(data.content);
      });

      eventSource.addEventListener("complete", (event) => {
        const data = parse(event as MessageEvent<string>);
        const answer = data.content || finalAnswer;
        callbacks.onComplete?.(answer);
        closedByServer = true;
        eventSource.close();
        resolve(answer);
      });

      eventSource.addEventListener("stream-error", (event) => {
        try {
          const data = parse(event as MessageEvent<string>);
          callbacks.onError?.(data.content);
          closedByServer = true;
          reject(new Error(data.content));
        } catch {
          const message = "Streaming connection failed. Check that the backend is running.";
          callbacks.onError?.(message);
          closedByServer = true;
          reject(new Error(message));
        } finally {
          eventSource.close();
        }
      });

      eventSource.onerror = () => {
        if (closedByServer) return;
        const message = "Streaming connection failed. Check that the backend is running.";
        callbacks.onError?.(message);
        eventSource.close();
        reject(new Error(message));
      };
    });
  }
};
