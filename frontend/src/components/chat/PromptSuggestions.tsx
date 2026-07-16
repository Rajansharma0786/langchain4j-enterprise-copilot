import { Button } from "@/components/ui/Button";

export const SUGGESTED_PROMPTS = [
  "What is the leave policy?",
  "How many earned leaves can I carry forward?",
  "What is the password policy?",
  "Can I use ChatGPT for coding?",
  "Show me order details for ORD-101",
  "What is the price of MacBook Pro?",
  "What is Tawseel revenue?"
];

export function PromptSuggestions({ onPick }: { onPick: (prompt: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {SUGGESTED_PROMPTS.map((prompt) => (
        <Button key={prompt} variant="outline" size="sm" onClick={() => onPick(prompt)}>
          {prompt}
        </Button>
      ))}
    </div>
  );
}
