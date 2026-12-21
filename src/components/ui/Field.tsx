import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// Shared by Input and Textarea.
export const fieldControl =
  "w-full rounded-control border bg-dark-surface-card px-3.5 text-base text-text-main " +
  "placeholder:text-text-dimmed transition-colors focus:outline-none focus-visible:ring-2 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

export function fieldState(hasError: boolean) {
  return hasError
    ? "border-danger focus-visible:ring-danger/30"
    : "border-dark-border hover:border-white/15 focus:border-primary focus-visible:ring-primary/25";
}

export function describedBy(id: string, { error, hint }: { error?: string; hint?: string }) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

type FieldProps = {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

export function Field({ id, label, hint, error, required, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-text-main">
          {label}
          {required && (
            <span aria-hidden="true" className="text-text-dimmed">
              {" "}*
            </span>
          )}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}