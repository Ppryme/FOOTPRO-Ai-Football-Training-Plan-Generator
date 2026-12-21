import type { ComponentProps, ReactNode } from "react";
import Spinner from "@/components/ui/Spinner";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/components/ui/ButtonStyles";

export type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export default function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  disabled,
  type = "button", // so buttons inside forms don't submit by accident
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {loading ? <Spinner size="sm" decorative /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
}