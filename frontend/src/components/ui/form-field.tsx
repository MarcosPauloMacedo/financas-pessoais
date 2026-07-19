import * as React from "react";

import { cn } from "@/lib/utils";

interface FormFieldProps {
  children: React.ReactNode;
  error?: string;
  className?: string;
}

function FormField({ children, error, className }: FormFieldProps) {
  return (
    <div className={cn("grid gap-2", className)}>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}

export { FormField };
