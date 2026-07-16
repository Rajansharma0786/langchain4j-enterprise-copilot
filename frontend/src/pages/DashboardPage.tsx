import { ArrowRight, Bot, Database, FileUp, HelpCircle, LockKeyhole, PackageSearch, ShoppingCart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { AccessBadge, RoleBadge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Role } from "@/types/roles";

const quickActions = [
  { label: "Ask HR Policy", to: "/chat", icon: HelpCircle },
  { label: "Ask IT Policy", to: "/chat", icon: LockKeyhole },
  { label: "Ask LMS Policy", to: "/chat", icon: Sparkles },
  { label: "Ask Product Price", to: "/chat", icon: PackageSearch },
  { label: "Ask Order Status", to: "/chat", icon: ShoppingCart },
  { label: "Upload Document", to: "/documents", icon: FileUp }
];

export function DashboardPage() {
  const [role] = useLocalStorage<Role>("altruist-role", "EMPLOYEE");
  return (
    <div className="page-shell space-y-6">
      <section className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <Card className="overflow-hidden">
          <CardContent className="relative p-6 sm:p-8">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">LangChain4j RAG + enterprise tools</p>
              <h2 className="text-3xl font-bold sm:text-4xl">Welcome to Altruist AI Enterprise Assistant</h2>
              <p className="mt-3 text-muted-foreground">
                Search policy documents, ask product and order questions, test role-based document access, and ingest knowledge into your Spring Boot backend.
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Access Context</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Active role</span>
              <RoleBadge role={role} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Access level</span>
              <AccessBadge role={role} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">AI assistant</span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600">
                <Bot className="h-4 w-4" />
                Ready
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Documents</span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                <Database className="h-4 w-4 text-primary" />
                Placeholder
              </span>
            </div>
          </CardContent>
        </Card>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {quickActions.map((action) => (
          <Link key={action.label} to={action.to} className="group rounded-lg border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-primary">
            <action.icon className="mb-5 h-6 w-6 text-primary" />
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold">{action.label}</p>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
