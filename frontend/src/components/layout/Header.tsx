import { Link, useLocation } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { AccessBadge, RoleBadge } from "@/components/ui/Badge";
import { ROLES, Role } from "@/types/roles";
import { useLocalStorage } from "@/hooks/useLocalStorage";

const titles: Record<string, string> = {
  "/": "Dashboard",
  "/chat": "AI Chat",
  "/voice": "Voice Assistant",
  "/documents": "Document Ingestion",
  "/access-control": "Access Control Demo",
  "/settings": "Settings"
};

export function Header() {
  const location = useLocation();
  const [role] = useLocalStorage<Role>("altruist-role", "EMPLOYEE");
  const title = titles[location.pathname] || "Altruist";

  return (
    <header className="sticky top-0 z-30 border-b bg-background/88 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-lg font-bold sm:text-xl">{title}</h1>
            <p className="hidden text-xs text-muted-foreground sm:block">Connected to LangChain4j enterprise intelligence</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <RoleBadge role={ROLES.includes(role as (typeof ROLES)[number]) ? role : "EMPLOYEE"} />
          <AccessBadge role={role} />
          <Link to="/settings" className="hidden rounded-lg border bg-card px-3 py-2 text-xs font-semibold text-muted-foreground transition hover:bg-muted sm:inline-flex">
            <ShieldAlert className="mr-2 h-4 w-4" />
            Local testing role
          </Link>
        </div>
      </div>
    </header>
  );
}
