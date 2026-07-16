import { Navigate, Outlet } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { MobileNav, Sidebar } from "@/components/layout/Sidebar";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Role } from "@/types/roles";

export function AppShell() {
  const [role] = useLocalStorage<Role | null>("altruist-role", null);
  if (!role) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <Header />
          <MobileNav />
          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
