import { ChangeEvent } from "react";
import { FileAudio } from "lucide-react";
import { FileUpload } from "@/components/ui/FileUpload";

export function AudioUploader({ onFile }: { onFile: (file: File) => void }) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) onFile(file);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <FileAudio className="h-4 w-4 text-primary" />
        Upload WAV audio
      </div>
      <FileUpload accept=".wav,audio/wav" onChange={handleChange} />
    </div>
  );
}
