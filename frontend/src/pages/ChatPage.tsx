import { ChatWindow } from "@/components/chat/ChatWindow";
import { useChat } from "@/hooks/useChat";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Role } from "@/types/roles";

export function ChatPage() {
  const [role] = useLocalStorage<Role>("altruist-role", "EMPLOYEE");
  const { messages, sendMessage, isLoading } = useChat();
  return (
    <div className="page-shell">
      <ChatWindow messages={messages} isLoading={isLoading} onSend={(message) => sendMessage(message, role)} />
    </div>
  );
}
