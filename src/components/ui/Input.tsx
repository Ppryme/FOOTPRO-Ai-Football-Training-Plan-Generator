import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Field, describedBy, fieldControl, fieldState } from "@/components/ui/Field";

export type InputProps = Omit<ComponentProps<"input">, "size"> & {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
  containerClassName?: string;
};

export default function Input({
  label,
  hint,
  error,
  leftIcon,
  rightElement,
  containerClassName,
  className,
  id,
  required,
  ...props
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <Field
      id={inputId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={containerClassName}
    >
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-text-dimmed [&_svg]:size-4.5">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(inputId, { error, hint })}
          className={cn(
            fieldControl,
            fieldState(!!error),
            "h-11",
            leftIcon && "pl-10",
            rightElement && "pr-12",
            className,
          )}
          {...props}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-1 flex items-center">{rightElement}</div>
        )}
      </div>
    </Field>
  );
}