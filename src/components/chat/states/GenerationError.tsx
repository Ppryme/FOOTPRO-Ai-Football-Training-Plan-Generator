import { RefreshCw, TriangleAlert } from "lucide-react";
import  Button  from "@/components/ui/Button";

type GenerationErrorProps = {
  /** What went wrong, in plain language. */
  message?: string;
  title?: string;
  /** When provided, a retry button is shown. */
  onRetry?: () => void;
};

// Shown in the conversation when a request fails.
export default function GenerationError({
  message = "Something went wrong while generating your plan. Please try again.",
  title = "Couldn’t generate your plan",
  onRetry,
}: GenerationErrorProps) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-card border border-danger/30 bg-danger/10 p-4"
    >
      <TriangleAlert className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
        <div className="flex flex-col gap-0.5">
          <p className="text-sm font-medium text-text-main">{title}</p>
          <p className="text-sm text-text-muted">{message}</p>
        </div>
        {onRetry && (
          <Button size="sm" variant="secondary" leftIcon={<RefreshCw />} onClick={onRetry}>
            Try again
          </Button>
        )}
      </div>
    </div>
  );
}