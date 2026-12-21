import type { ComponentProps } from "react";
import Spinner from "@/components/ui/Spinner";
import { iconButtonClasses, type ButtonSize, type ButtonVariant } from "@/components/ui/ButtonStyles";

export type IconButtonProps = Omit<ComponentProps<"button">, "aria-label"> & {
  /** Required: an icon-only button needs an accessible name. */
  "aria-label": string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
};

export default function IconButton({
  variant = "ghost",
  size = "md",
  loading = false,
  disabled,
  type = "button",
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={iconButtonClasses({ variant, size, className })}
      {...props}
    >
      {loading ? <Spinner size="sm" decorative /> : children}
    </button>
  );
}