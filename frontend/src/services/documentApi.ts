import { apiClient, normalizeResponse } from "@/services/apiClient";
import { DocumentUploadFields } from "@/types/api";

export const documentApi = {
  async upload(values: DocumentUploadFields, onUploadProgress?: (progress: number) => void) {
    const formData = new FormData();
    formData.append("file", values.file[0]);
    formData.append("department", values.department);
    formData.append("author", values.author);
    formData.append("versionNo", String(values.versionNo));
    formData.append("effectiveDate", values.effectiveDate);
    formData.append("sensitivity", values.sensitivity);
    formData.append("allowedRoles", values.allowedRoles.join(","));

    const { data } = await apiClient.post("/rag/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (event) => {
        if (event.total) onUploadProgress?.(Math.round((event.loaded * 100) / event.total));
      }
    });
    return normalizeResponse(data);
  }
};
