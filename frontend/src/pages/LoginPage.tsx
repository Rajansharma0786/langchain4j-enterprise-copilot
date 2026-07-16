import { Bot, ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AccessBadge, RoleBadge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { ROLES, Role } from "@/types/roles";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export function LoginPage() {
  const navigate = useNavigate();
  const [, setRole] = useLocalStorage<Role | null>("altruist-role", null);

  function chooseRole(role: Role) {
    setRole(role);
    navigate("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-5xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-glow">
            <Bot className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-bold sm:text-5xl">Altruist</h1>
          <p className="mt-3 text-muted-foreground">Choose a local testing role to enter the AI Enterprise Assistant.</p>
        </div>
        <Card>
          <CardContent>
            <div className="mb-5 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-100">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
              Role selection is only for local testing. In production this must come from JWT/Spring Security.
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ROLES.map((role) => (
                <button key={role} onClick={() => chooseRole(role)} className="rounded-lg border bg-card p-4 text-left transition hover:-translate-y-0.5 hover:border-primary hover:shadow-soft">
                  <div className="mb-4 flex justify-between gap-2">
                    <RoleBadge role={role} />
                    <AccessBadge role={role} />
                  </div>
                  <p className="text-lg font-bold">{role}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Continue as {role.toLowerCase()}.</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
