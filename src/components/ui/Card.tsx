import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type CardProps = ComponentProps<"div"> & {
  variant?: "glass" | "solid" | "outline";
  padding?: "none" | "sm" | "md" | "lg";
  /** Adds a hover state. Wrap the card in a link/button for real interactivity. */
  interactive?: boolean;
};

const variants = {
  glass: "border-dark-border bg-dark-surface-card shadow-card",
  solid: "border-dark-border bg-dark-surface shadow-card",
  outline: "border-dark-border bg-transparent",
};

const paddings = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export default function Card({
  variant = "glass",
  padding = "md",
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border",
        variants[variant],
        paddings[padding],
        interactive && "transition-colors hover:border-white/15 hover:bg-white/5",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mb-4 flex flex-col gap-1", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("font-display text-lg font-semibold", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-sm text-text-muted", className)} {...props} />;
}