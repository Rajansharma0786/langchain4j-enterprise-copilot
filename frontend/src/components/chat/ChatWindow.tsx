import { Loader2, MessageSquarePlus } from "lucide-react";
import { ChatInput } from "@/components/chat/ChatInput";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { PromptSuggestions } from "@/components/chat/PromptSuggestions";
import { Card } from "@/components/ui/Card";
import { ChatMessageModel } from "@/hooks/useChat";

export function ChatWindow({
  messages,
  isLoading,
  onSend
}: {
  messages: ChatMessageModel[];
  isLoading: boolean;
  onSend: (message: string) => void;
}) {
  return (
    <Card className="flex min-h-[calc(100vh-7rem)] overflow-hidden">
      <aside className="hidden w-72 border-r bg-muted/30 p-4 xl:block">
        <div className="mb-4 flex items-center gap-2 text-sm font-semibold">
          <MessageSquarePlus className="h-4 w-4 text-primary" />
          Conversations
        </div>
        <div className="space-y-2">
          <button className="w-full rounded-lg bg-card px-3 py-3 text-left text-sm font-medium shadow-sm">Enterprise assistant</button>
          <button className="w-full rounded-lg px-3 py-3 text-left text-sm text-muted-foreground hover:bg-card">HR policy questions</button>
          <button className="w-full rounded-lg px-3 py-3 text-left text-sm text-muted-foreground hover:bg-card">Orders and products</button>
        </div>
      </aside>
      <section className="flex min-w-0 flex-1 flex-col">
        <div className="border-b p-4">
          <PromptSuggestions onPick={onSend} />
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              role={message.role}
              content={message.content}
              thinking={message.thinking}
              toolEvents={message.toolEvents}
              isStreaming={message.isStreaming}
              isError={message.isError}
            />
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Altruist AI is searching enterprise knowledge...
            </div>
          )}
        </div>
        <ChatInput onSend={onSend} isLoading={isLoading} />
      </section>
    </Card>
  );
}
