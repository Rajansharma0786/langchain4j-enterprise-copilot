import { getBackendBaseUrl, apiClient, normalizeResponse } from "@/services/apiClient";
import { streamChat, type StreamCallbacks } from "@/services/streamChat";

export const chatApi = {
  async ask(message: string) {
    const { data } = await apiClient.get("/chat", { params: { message } });
    return normalizeResponse(data);
  },
  askStream(message: string, callbacks: StreamCallbacks) {
    const baseUrl = getBackendBaseUrl().replace(/\/$/, "");
    const url = `${baseUrl}/chat/stream?message=${encodeURIComponent(message)}`;
    return streamChat(url, callbacks);
  }
};
