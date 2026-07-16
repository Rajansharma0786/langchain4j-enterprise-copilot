import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { FileText, Wand2 } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { AccessBadge, SensitivityBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { FileUpload } from "@/components/ui/FileUpload";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";
import { RoleMultiSelect } from "@/components/documents/RoleMultiSelect";
import { documentApi } from "@/services/documentApi";
import { toApiError } from "@/services/apiClient";
import { Department, DocumentUploadFields, Sensitivity, UploadedDocumentSummary } from "@/types/api";
import { Role } from "@/types/roles";
import { useState } from "react";

const schema = z.object({
  file: z.custom<FileList>((value) => value instanceof FileList && value.length > 0, "A document file is required."),
  department: z.enum(["HR", "FINANCE", "IT", "LMS", "CORPORATE"]),
  author: z.string().min(2, "Author is required."),
  versionNo: z.coerce.number().min(1, "Version must be 1 or higher."),
  effectiveDate: z.string().min(1, "Effective date is required."),
  sensitivity: z.enum(["PUBLIC", "INTERNAL", "CONFIDENTIAL", "RESTRICTED"]),
  allowedRoles: z.array(z.string()).min(1, "Select at least one role.")
});

type UploadFormValues = z.infer<typeof schema>;

const presets: Array<{
  name: string;
  department: Department;
  sensitivity: Sensitivity;
  allowedRoles: Role[];
}> = [
  {
    name: "Corporate Knowledge Base",
    department: "CORPORATE",
    sensitivity: "INTERNAL",
    allowedRoles: ["EMPLOYEE", "CONTRACTOR", "TRAINER", "TRAINEE", "HR", "MANAGER", "FINANCE", "IT", "ADMIN", "MD", "CEO"]
  },
  { name: "Finance Revenue Report", department: "FINANCE", sensitivity: "RESTRICTED", allowedRoles: ["FINANCE", "CFO", "MD", "CEO"] },
  { name: "HR Policy", department: "HR", sensitivity: "INTERNAL", allowedRoles: ["EMPLOYEE", "HR", "MANAGER", "ADMIN", "MD", "CEO"] }
];

export function DocumentUploadForm() {
  const toast = useToast();
  const [progress, setProgress] = useState(0);
  const [summary, setSummary] = useState<UploadedDocumentSummary | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<UploadFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      department: "CORPORATE",
      author: "Corporate Governance & HR Policy Office",
      versionNo: 1,
      effectiveDate: new Date().toISOString().slice(0, 10),
      sensitivity: "INTERNAL",
      allowedRoles: ["EMPLOYEE", "HR", "MANAGER", "ADMIN", "MD", "CEO"]
    }
  });

  const mutation = useMutation({
    mutationFn: (values: DocumentUploadFields) => documentApi.upload(values, setProgress),
    onSuccess: (_, values) => {
      const file = values.file[0];
      setSummary({ fileName: file.name, ...values });
      toast.push({ type: "success", title: "Document uploaded", description: "The RAG knowledge base ingestion request completed." });
    },
    onError: (error) => {
      toast.push({ type: "error", title: "Upload failed", description: toApiError(error) });
    }
  });

  function applyPreset(preset: (typeof presets)[number]) {
    setValue("department", preset.department);
    setValue("sensitivity", preset.sensitivity);
    setValue("allowedRoles", preset.allowedRoles);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_22rem]">
      <Card>
        <CardHeader>
          <CardTitle>Secure Document Upload</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-5" onSubmit={handleSubmit((values) => mutation.mutate(values as DocumentUploadFields))}>
            <div>
              <FileUpload accept=".pdf,.txt,text/plain,application/pdf" {...register("file")} />
              {errors.file && <p className="mt-2 text-sm text-destructive">{errors.file.message}</p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium">
                Department
                <Select {...register("department")}>
                  {["HR", "FINANCE", "IT", "LMS", "CORPORATE"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </Select>
              </label>
              <label className="space-y-2 text-sm font-medium">
                Sensitivity
                <Select {...register("sensitivity")}>
                  {["PUBLIC", "INTERNAL", "CONFIDENTIAL", "RESTRICTED"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </Select>
              </label>
              <label className="space-y-2 text-sm font-medium">
                Author
                <Input {...register("author")} />
                {errors.author && <p className="text-sm text-destructive">{errors.author.message}</p>}
              </label>
              <label className="space-y-2 text-sm font-medium">
                Version
                <Input type="number" min={1} {...register("versionNo")} />
                {errors.versionNo && <p className="text-sm text-destructive">{errors.versionNo.message}</p>}
              </label>
              <label className="space-y-2 text-sm font-medium sm:col-span-2">
                Effective Date
                <Input type="date" {...register("effectiveDate")} />
                {errors.effectiveDate && <p className="text-sm text-destructive">{errors.effectiveDate.message}</p>}
              </label>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Allowed Roles</p>
              <Controller
                control={control}
                name="allowedRoles"
                render={({ field }) => <RoleMultiSelect value={field.value as Role[]} onChange={field.onChange} />}
              />
              {errors.allowedRoles && <p className="text-sm text-destructive">{errors.allowedRoles.message}</p>}
            </div>
            {mutation.isPending && (
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-primary transition-all" style={{ width: `${progress || 12}%` }} />
              </div>
            )}
            <Button type="submit" isLoading={mutation.isPending}>
              Upload to RAG
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Recommended Presets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {presets.map((preset) => (
              <button key={preset.name} onClick={() => applyPreset(preset)} className="w-full rounded-lg border p-3 text-left transition hover:bg-muted">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <Wand2 className="h-4 w-4 text-primary" />
                  {preset.name}
                </span>
                <span className="mt-2 flex gap-2">
                  <SensitivityBadge sensitivity={preset.sensitivity} />
                  <AccessBadge role={preset.allowedRoles[0]} />
                </span>
              </button>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upload Summary</CardTitle>
          </CardHeader>
          <CardContent>
            {summary ? (
              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-2 font-semibold">
                  <FileText className="h-4 w-4 text-primary" />
                  {summary.fileName}
                </p>
                <p className="text-muted-foreground">Department: {summary.department}</p>
                <p className="text-muted-foreground">Author: {summary.author}</p>
                <p className="text-muted-foreground">Version: {summary.versionNo}</p>
                <SensitivityBadge sensitivity={summary.sensitivity} />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Uploaded document metadata will appear here after a successful request.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-sm text-amber-700 dark:text-amber-200">
              Role selection is only for local testing. In production this must come from JWT/Spring Security.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
