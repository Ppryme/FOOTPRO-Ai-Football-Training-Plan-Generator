import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex shrink-0 select-none items-center justify-center gap-2 font-display font-semibold whitespace-nowrap " +
  "transition-colors duration-150 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary " +
  "disabled:cursor-not-allowed disabled:opacity-50 " +
  "motion-safe:active:scale-[0.98]";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-mint-950 shadow-[0_0_24px_-8px_rgba(0,255,159,0.6)] hover:bg-primary-hover",
  secondary:
    "border border-dark-border bg-dark-surface-card text-text-main hover:bg-white/[0.07]",
  outline: "border border-primary/40 text-primary hover:bg-primary/10",
  ghost: "text-text-muted hover:bg-white/[0.06] hover:text-text-main",
  danger: "bg-danger text-white hover:bg-danger/90",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm rounded-control [&_svg]:size-4",
  md: "h-11 px-5 text-[0.9375rem] rounded-control [&_svg]:size-[1.125rem]",
  lg: "h-12 px-6 text-base rounded-control [&_svg]:size-5",
};

const iconButtonSizes: Record<ButtonSize, string> = {
  sm: "size-9 rounded-control [&_svg]:size-4",
  md: "size-11 rounded-control [&_svg]:size-5",
  lg: "size-12 rounded-control [&_svg]:size-6",
};

type StyleOptions = {
  variant: ButtonVariant;
  size: ButtonSize;
  fullWidth?: boolean;
  className?: string;
};

export function buttonClasses({ variant, size, fullWidth, className }: StyleOptions) {
  return cn(base, variants[variant], buttonSizes[size], fullWidth && "w-full", className);
}

export function iconButtonClasses({ variant, size, className }: StyleOptions) {
  return cn(base, variants[variant], iconButtonSizes[size], className);
}