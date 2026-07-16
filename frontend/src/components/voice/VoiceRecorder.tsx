import { Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function VoiceRecorder({
  isRecording,
  isLoading,
  onToggle
}: {
  isRecording: boolean;
  isLoading?: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-5 py-4">
      <button
        type="button"
        onClick={onToggle}
        disabled={isLoading}
        className="focus-ring relative flex h-36 w-36 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow transition hover:scale-[1.02] disabled:opacity-60"
        aria-label={isRecording ? "Stop recording" : "Start recording"}
      >
        <span className="absolute inset-0 rounded-full border border-white/30" />
        {isRecording ? <Square className="h-12 w-12" /> : <Mic className="h-14 w-14" />}
      </button>
      <Button type="button" variant={isRecording ? "destructive" : "outline"} onClick={onToggle} isLoading={isLoading}>
        {isRecording ? "Stop listening" : "Start voice prompt"}
      </Button>
    </div>
  );
}
