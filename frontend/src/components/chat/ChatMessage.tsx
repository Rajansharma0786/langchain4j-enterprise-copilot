import { BrainCircuit, CheckCircle2, Sparkles, User, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChatMessage({
  role,
  content,
  thinking,
  toolEvents,
  isStreaming,
  isError
}: {
  role: "user" | "assistant";
  content: string;
  thinking?: string;
  toolEvents?: string[];
  isStreaming?: boolean;
  isError?: boolean;
}) {
  const isUser = role === "user";
  return (
    <div className={cn("flex gap-3", isUser && "flex-row-reverse")}>
      <div className={cn("mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full", isUser ? "bg-primary text-primary-foreground" : "border bg-foreground text-background")}>
        {isUser ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
      </div>
      <div className={cn("max-w-[84%] rounded-lg px-4 py-3 text-sm leading-6 shadow-sm", isUser ? "bg-primary text-primary-foreground" : "border bg-card", isError && "border-destructive/30 text-destructive")}>
        {!isUser && (isStreaming || thinking || toolEvents?.length) && (
          <div className="mb-3 space-y-2 rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2 font-semibold text-foreground">
              <BrainCircuit className={cn("h-4 w-4", isStreaming && "animate-pulse text-primary")} />
              {isStreaming ? "Thinking" : "Thought process"}
            </div>
            {thinking && <p className="max-h-28 overflow-y-auto whitespace-pre-wrap">{thinking}</p>}
            {toolEvents?.map((event, index) => (
              <p key={`${event}-${index}`} className="flex items-center gap-2">
                <Wrench className="h-3.5 w-3.5 text-primary" />
                {event}
              </p>
            ))}
            {!isStreaming && !thinking && <p className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />Ready</p>}
          </div>
        )}
        {content ? (
          content.split("\n").map((line, index) => (
            <p key={`${line}-${index}`} className="whitespace-pre-wrap">
              {line}
              {isStreaming && index === content.split("\n").length - 1 && <span className="ml-0.5 inline-block h-4 w-1 animate-pulse rounded-full bg-primary align-middle" />}
            </p>
          ))
        ) : (
          !isUser && <p className="text-muted-foreground">Preparing response...</p>
        )}
      </div>
    </div>
  );
}
