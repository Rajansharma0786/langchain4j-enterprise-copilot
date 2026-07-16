import { InputHTMLAttributes, forwardRef } from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

export const FileUpload = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <label className={cn("focus-within:ring-primary flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed bg-card px-4 py-8 text-center transition hover:bg-muted/45 focus-within:ring-2", className)}>
    <UploadCloud className="mb-3 h-8 w-8 text-primary" />
    <span className="text-sm font-semibold">Choose a file</span>
    <span className="mt-1 text-xs text-muted-foreground">PDF, TXT, or WAV depending on workflow</span>
    <input ref={ref} type="file" className="sr-only" {...props} />
  </label>
));
FileUpload.displayName = "FileUpload";
