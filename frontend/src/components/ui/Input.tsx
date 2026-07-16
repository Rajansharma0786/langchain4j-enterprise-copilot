import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "focus-ring h-10 w-full rounded-lg border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
