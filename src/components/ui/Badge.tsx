import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "neutral" | "mint" | "success" | "warning" | "danger" | "info";

type BadgeProps = ComponentProps<"span"> & {
  variant?: BadgeVariant;
  size?: "sm" | "md";
  /** Small status dot before the text. */
  dot?: boolean;
};

const variants: Record<BadgeVariant, string> = {
  neutral: "border-dark-border bg-white/[0.06] text-text-muted",
  mint: "border-primary/25 bg-primary/10 text-primary",
  success: "border-success/25 bg-success/10 text-success",
  warning: "border-warning/25 bg-warning/10 text-warning",
  danger: "border-danger/25 bg-danger/10 text-danger",
  info: "border-info/25 bg-info/10 text-info",
};

const sizes = {
  sm: "h-5 px-2 text-xs",
  md: "h-6 px-2.5 text-[0.8125rem]",
};

export default function Badge({
  variant = "neutral",
  size = "md",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}