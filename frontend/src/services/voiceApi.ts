import { apiClient, normalizeResponse } from "@/services/apiClient";

export const voiceApi = {
  async textFallback(message: string) {
    const { data } = await apiClient.get("/chat", { params: { message } });
    return normalizeResponse(data);
  },
  async audio(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await apiClient.post("/voice/audio", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return normalizeResponse(data);
  }
};
