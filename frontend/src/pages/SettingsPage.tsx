import { Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";
import { DEFAULT_BASE_URL } from "@/services/apiClient";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { ROLES, Role } from "@/types/roles";

export function SettingsPage() {
  const [baseUrl, setBaseUrl] = useLocalStorage("altruist-backend-url", DEFAULT_BASE_URL);
  const [role, setRole] = useLocalStorage<Role>("altruist-role", "EMPLOYEE");
  const [voiceResponse, setVoiceResponse] = useLocalStorage("altruist-voice-response", true);
  const [debugLogs, setDebugLogs] = useLocalStorage("altruist-debug-logs", false);
  const [theme, setTheme] = useLocalStorage("altruist-theme", "system");
  const toast = useToast();

  return (
    <div className="page-shell max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Application Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <label className="space-y-2 text-sm font-medium">
            Backend base URL
            <Input value={baseUrl} onChange={(event) => setBaseUrl(event.target.value)} />
            <span className="block text-xs font-normal text-muted-foreground">Use `/api` with Vite dev server, or `http://localhost:8943` when CORS/reverse proxy is configured.</span>
          </label>
          <label className="space-y-2 text-sm font-medium">
            Selected role
            <Select value={role} onChange={(event) => setRole(event.target.value as Role)}>
              {ROLES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </Select>
          </label>
          <label className="flex items-center justify-between rounded-lg border p-4 text-sm font-medium">
            Enable voice response
            <input type="checkbox" checked={voiceResponse} onChange={(event) => setVoiceResponse(event.target.checked)} className="h-5 w-5 accent-primary" />
          </label>
          <label className="flex items-center justify-between rounded-lg border p-4 text-sm font-medium">
            Enable debug logs
            <input type="checkbox" checked={debugLogs} onChange={(event) => setDebugLogs(event.target.checked)} className="h-5 w-5 accent-primary" />
          </label>
          <label className="space-y-2 text-sm font-medium">
            Theme
            <Select value={theme} onChange={(event) => setTheme(event.target.value)}>
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </Select>
          </label>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-100">
            Role selection is only for local testing. In production this must come from JWT/Spring Security.
          </div>
          <Button onClick={() => toast.push({ type: "success", title: "Settings saved", description: "Preferences are stored locally in this browser." })}>
            <Save className="h-4 w-4" />
            Save settings
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
