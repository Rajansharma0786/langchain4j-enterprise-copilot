import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Toast = { id: string; title: string; description?: string; type: "success" | "error" };

const ToastContext = createContext<{ push: (toast: Omit<Toast, "id">) => void } | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) return { push: () => undefined };
  return context;
}

export function ToasterProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const value = useMemo(
    () => ({
      push: (toast: Omit<Toast, "id">) => {
        const id = crypto.randomUUID();
        setToasts((current) => [...current, { ...toast, id }]);
        window.setTimeout(() => setToasts((current) => current.filter((item) => item.id !== id)), 4200);
      }
    }),
    []
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport toasts={toasts} />
    </ToastContext.Provider>
  );
}

export function Toaster() {
  return null;
}

function ToastViewport({ toasts }: { toasts: Toast[] }) {
  return (
    <div className="fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
      {toasts.map((toast) => (
        <div key={toast.id} className="rounded-lg border bg-card p-4 shadow-soft">
          <div className="flex gap-3">
            {toast.type === "success" ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <XCircle className="h-5 w-5 text-destructive" />}
            <div>
              <p className="text-sm font-semibold">{toast.title}</p>
              {toast.description && <p className={cn("mt-1 text-sm text-muted-foreground")}>{toast.description}</p>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
