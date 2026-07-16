import { Role } from "@/types/roles";

export type Department = "HR" | "FINANCE" | "IT" | "LMS" | "CORPORATE";
export type Sensitivity = "PUBLIC" | "INTERNAL" | "CONFIDENTIAL" | "RESTRICTED";

export interface ChatResponse {
  answer?: string;
  response?: string;
  message?: string;
  content?: string;
  [key: string]: unknown;
}

export type StreamChatEventType = "thinking" | "token" | "tool" | "complete" | "error";

export interface StreamChatEvent {
  type: StreamChatEventType;
  content: string;
  timestamp: string;
}

export interface VoiceTextRequest {
  message: string;
}

export interface DocumentUploadFields {
  file: FileList;
  department: Department;
  author: string;
  versionNo: number;
  effectiveDate: string;
  sensitivity: Sensitivity;
  allowedRoles: Role[];
}

export interface UploadedDocumentSummary {
  fileName: string;
  department: Department;
  author: string;
  versionNo: number;
  effectiveDate: string;
  sensitivity: Sensitivity;
  allowedRoles: Role[];
}
