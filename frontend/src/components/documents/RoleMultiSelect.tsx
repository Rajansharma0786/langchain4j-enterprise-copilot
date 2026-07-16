import { Check } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Role, ROLE_LABELS } from "@/types/roles";

const ROLE_OPTIONS: Role[] = ["EMPLOYEE", "CONTRACTOR", "TRAINER", "TRAINEE", "HR", "MANAGER", "FINANCE", "CFO", "IT", "ADMIN", "MD", "CEO"];

export function RoleMultiSelect({ value, onChange }: { value: Role[]; onChange: (roles: Role[]) => void }) {
  function toggle(role: Role) {
    onChange(value.includes(role) ? value.filter((item) => item !== role) : [...value, role]);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {ROLE_OPTIONS.map((role) => {
          const selected = value.includes(role);
          return (
            <Button
              key={role}
              type="button"
              variant={selected ? "primary" : "outline"}
              size="sm"
              onClick={() => toggle(role)}
              className={cn("h-9", selected && "shadow-none")}
            >
              {selected && <Check className="h-3.5 w-3.5" />}
              {ROLE_LABELS[role]}
            </Button>
          );
        })}
      </div>
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((role) => (
            <Badge key={role} className="bg-muted text-muted-foreground">
              {ROLE_LABELS[role]}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
