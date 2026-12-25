type AiGenerationIndicatorProps = {
  label?: string;
};

// Shown while the request is in flight, before any text has arrived.
export default function AiGenerationIndicator({ label = "Building your plan" }: AiGenerationIndicatorProps) {
  return (
    <div role="status" className="flex items-center gap-2.5 py-1.5 text-sm text-text-muted">
      <span aria-hidden="true" className="flex items-center gap-1">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            style={{ animationDelay: `${delay}ms` }}
            className="size-1.5 rounded-full bg-primary motion-safe:animate-bounce"
          />
        ))}
      </span>
      <span>{label}…</span>
    </div>
  );
}