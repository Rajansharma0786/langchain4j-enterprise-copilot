import { LockKeyhole, SendHorizontal } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { AccessBadge, RoleBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { chatApi } from "@/services/chatApi";
import { toApiError } from "@/services/apiClient";
import { PRIVILEGED_ROLES, Role } from "@/types/roles";

const restrictedQuestion = "From Tawseel project how much revenue did we generate?";

export function AccessControlDemoPage() {
  const [role] = useLocalStorage<Role>("altruist-role", "EMPLOYEE");
  const [answer, setAnswer] = useState("");
  const canAccess = PRIVILEGED_ROLES.includes(role);
  const mutation = useMutation({
    mutationFn: () => chatApi.ask(`[Role: ${role}] ${restrictedQuestion}`),
    onSuccess: setAnswer,
    onError: (error) => setAnswer(toApiError(error))
  });

  return (
    <div className="page-shell grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
      <Card>
        <CardHeader>
          <CardTitle>Access Simulation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-muted-foreground">Selected role</span>
            <RoleBadge role={role} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-muted-foreground">Expected behavior</span>
            <AccessBadge role={role} />
          </div>
          <div className="rounded-lg border bg-muted/35 p-4 text-sm">
            {canAccess ? "Finance, MD, and CEO roles should receive the finance answer when the document exists." : "Employee and non-finance roles should receive access denied for restricted finance content."}
          </div>
          <Button onClick={() => mutation.mutate()} isLoading={mutation.isPending}>
            <SendHorizontal className="h-4 w-4" />
            Run restricted question
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Restricted Question</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-start gap-3 rounded-lg border bg-card p-4">
            <LockKeyhole className="mt-1 h-5 w-5 text-primary" />
            <p className="font-medium">{restrictedQuestion}</p>
          </div>
          <div className="min-h-48 rounded-lg border bg-muted/30 p-4">
            <p className="whitespace-pre-wrap text-sm text-muted-foreground">
              {answer || "Run the demo to call /chat with the selected role context and inspect the backend response."}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
