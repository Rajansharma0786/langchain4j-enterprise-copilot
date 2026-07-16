import axios, { AxiosError } from "axios";

export const DEFAULT_BASE_URL = "/api";

export function getBackendBaseUrl() {
  try {
    return JSON.parse(localStorage.getItem("altruist-backend-url") || "null") || DEFAULT_BASE_URL;
  } catch {
    return DEFAULT_BASE_URL;
  }
}

export const apiClient = axios.create({
  baseURL: getBackendBaseUrl(),
  timeout: 60000
});

apiClient.interceptors.request.use((config) => {
  config.baseURL = getBackendBaseUrl();
  return config;
});

export function toApiError(error: unknown) {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string; error?: string }>;
    if (axiosError.code === "ECONNABORTED") return "The request timed out. Please try again.";
    if (!axiosError.response) return "Backend is unreachable. Check that Spring Boot is running on the configured URL.";
    return axiosError.response.data?.message || axiosError.response.data?.error || `Request failed with status ${axiosError.response.status}.`;
  }
  return error instanceof Error ? error.message : "Something went wrong.";
}

export function normalizeResponse(data: unknown) {
  if (typeof data === "string") return data;
  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    return String(record.answer || record.response || record.message || record.content || JSON.stringify(data, null, 2));
  }
  return String(data ?? "");
}
