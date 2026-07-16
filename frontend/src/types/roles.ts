export const ROLES = ["EMPLOYEE", "HR", "FINANCE", "MANAGER", "IT", "ADMIN", "MD", "CEO"] as const;

export type Role = (typeof ROLES)[number] | "CONTRACTOR" | "TRAINER" | "TRAINEE" | "CFO";

export const ROLE_LABELS: Record<string, string> = {
  EMPLOYEE: "Employee",
  HR: "HR",
  FINANCE: "Finance",
  MANAGER: "Manager",
  IT: "IT",
  ADMIN: "Admin",
  MD: "MD",
  CEO: "CEO",
  CONTRACTOR: "Contractor",
  TRAINER: "Trainer",
  TRAINEE: "Trainee",
  CFO: "CFO"
};

export const PRIVILEGED_ROLES = ["FINANCE", "MD", "CEO", "CFO"];
