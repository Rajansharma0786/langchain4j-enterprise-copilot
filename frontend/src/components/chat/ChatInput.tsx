import { FormEvent, useState } from "react";
import { SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";

export function ChatInput({ onSend, isLoading }: { onSend: (message: string) => void; isLoading?: boolean }) {
  const [value, setValue] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!value.trim()) return;
    onSend(value);
    setValue("");
  }

  return (
    <form onSubmit={submit} className="border-t bg-card p-3">
      <div className="mx-auto flex max-w-4xl gap-3">
        <Textarea
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) submit(event);
          }}
          placeholder="Ask about policy, orders, product price, or secure documents..."
          className="min-h-12 resize-none"
        />
        <Button type="submit" size="icon" isLoading={isLoading} aria-label="Send message">
          <SendHorizontal className="h-5 w-5" />
        </Button>
      </div>
    </form>
  );
}
