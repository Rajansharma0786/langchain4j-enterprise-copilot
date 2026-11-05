export interface StreamCallbacks {
  onToken: (token: string) => void;
  onThinking?: (thinking: string) => void;
  onTool?: (tool: string) => void;
  onComplete?: (answer: string) => void;
  onError?: (error: string) => void;
}

const CONNECTION_ERROR = "Streaming connection failed. Check that the backend is running.";

/** Consume one response and close the stream on every terminal path. */
export function streamChat(url: string, callbacks: StreamCallbacks): Promise<string> {
  return new Promise((resolve, reject) => {
    const source = new EventSource(url);
    let answer = "";
    let settled = false;

    const fail = (error: Error) => {
      if (settled) return;
      settled = true;
      source.close();
      reject(error);
      // An error subscriber must not prevent promise settlement or cleanup.
      try { callbacks.onError?.(error.message); } catch { /* retain the original error */ }
    };

    const listen = (name: string, consume: (content: string) => void) => {
      source.addEventListener(name, (event) => {
        if (settled) return;
        try {
          const payload: unknown = JSON.parse((event as MessageEvent<string>).data);
          if (!payload || typeof payload !== "object" ||
              !("content" in payload) || typeof payload.content !== "string") {
            throw new Error("Invalid streaming response: expected string content.");
          }
          consume(payload.content);
        } catch (error) {
          fail(error instanceof Error ? error : new Error("Invalid streaming response."));
        }
      });
    };

    listen("thinking", (content) => callbacks.onThinking?.(content));
    listen("tool", (content) => callbacks.onTool?.(content));
    listen("token", (content) => {
      answer += content;
      callbacks.onToken(content);
    });
    listen("complete", (content) => {
      const result = content || answer;
      settled = true;
      source.close();
      try { callbacks.onComplete?.(result); resolve(result); }
      catch (error) { reject(error); }
    });
    listen("stream-error", (content) => fail(new Error(content || CONNECTION_ERROR)));
    source.onerror = () => fail(new Error(CONNECTION_ERROR));
  });
}
