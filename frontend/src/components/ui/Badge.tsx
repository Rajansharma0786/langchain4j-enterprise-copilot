import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { PRIVILEGED_ROLES, Role, ROLE_LABELS } from "@/types/roles";
import { Sensitivity } from "@/types/api";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold leading-none", className)}
      {...props}
    />
  );
}

export function RoleBadge({ role }: { role: Role | string }) {
  const privileged = PRIVILEGED_ROLES.includes(role);
  return (
    <Badge className={cn(privileged ? "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-200" : "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-200")}>
      {ROLE_LABELS[role] || role}
    </Badge>
  );
}

export function AccessBadge({ role }: { role: Role | string }) {
  const privileged = PRIVILEGED_ROLES.includes(role);
  return (
    <Badge className={privileged ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200" : "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200"}>
      {privileged ? "Privileged Access" : "Internal Access"}
    </Badge>
  );
}

export function SensitivityBadge({ sensitivity }: { sensitivity: Sensitivity }) {
  const styles: Record<Sensitivity, string> = {
    PUBLIC: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200",
    INTERNAL: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-200",
    CONFIDENTIAL: "border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-500/30 dark:bg-orange-500/15 dark:text-orange-200",
    RESTRICTED: "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-200"
  };
  return <Badge className={styles[sensitivity]}>{sensitivity}</Badge>;
}
