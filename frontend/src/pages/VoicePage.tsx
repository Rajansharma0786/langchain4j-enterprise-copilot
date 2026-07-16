import { useMutation } from "@tanstack/react-query";
import { Volume2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { AudioUploader } from "@/components/voice/AudioUploader";
import { VoiceRecorder } from "@/components/voice/VoiceRecorder";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Textarea";
import { useToast } from "@/components/ui/Toast";
import { toApiError } from "@/services/apiClient";
import { voiceApi } from "@/services/voiceApi";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export function VoicePage() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [voiceEnabled] = useLocalStorage("altruist-voice-response", true);
  const toast = useToast();

  const textMutation = useMutation({
    mutationFn: voiceApi.textFallback,
    onSuccess: (answer) => {
      setResponse(answer);
      if (voiceEnabled && "speechSynthesis" in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance(answer));
    },
    onError: (error) => toast.push({ type: "error", title: "Voice chat failed", description: toApiError(error) })
  });

  const audioMutation = useMutation({
    mutationFn: voiceApi.audio,
    onSuccess: (answer) => {
      setResponse(answer);
      setTranscript("Audio uploaded and processed by Whisper service.");
      if (voiceEnabled && "speechSynthesis" in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance(answer));
    },
    onError: (error) => toast.push({ type: "error", title: "Audio upload failed", description: toApiError(error) })
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    if (transcript.trim()) textMutation.mutate(transcript.trim());
  }

  return (
    <div className="page-shell grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Voice Assistant</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <VoiceRecorder isRecording={isRecording} isLoading={textMutation.isPending || audioMutation.isPending} onToggle={() => setIsRecording((value) => !value)} />
          <AudioUploader onFile={(file) => audioMutation.mutate(file)} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Text Fallback</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={submit}>
            <Textarea value={transcript} onChange={(event) => setTranscript(event.target.value)} placeholder="Type or review transcribed text..." />
            <Button type="submit" isLoading={textMutation.isPending}>
              Ask with /chat fallback
            </Button>
          </form>
          <div className="mt-6 rounded-lg border bg-muted/35 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Volume2 className="h-4 w-4 text-primary" />
              AI response
            </div>
            <p className="min-h-24 whitespace-pre-wrap text-sm text-muted-foreground">{response || "Voice response will appear here after text or audio processing."}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
