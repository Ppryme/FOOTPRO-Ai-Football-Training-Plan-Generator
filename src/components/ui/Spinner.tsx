import { cn } from "@/lib/cn";

type SpinnerProps = {
  size?: "sm" | "md" | "lg";
  /** Text announced to screen readers. */
  label?: string;
  /** Hide from screen readers (use when a parent already announces loading). */
  decorative?: boolean;
  className?: string;
};

const sizes = { sm: "size-4", md: "size-6", lg: "size-9" };

// Inherits the surrounding text colour. Standalone: <Spinner className="text-primary" />
export default function Spinner({
  size = "md",
  label = "Loading",
  decorative = false,
  className,
}: SpinnerProps) {
  return (
    <span role={decorative ? undefined : "status"} className="inline-flex">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={cn("animate-spin motion-reduce:[animation-duration:2.5s]", sizes[size], className)}
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {!decorative && <span className="sr-only">{label}</span>}
    </span>
  );
}