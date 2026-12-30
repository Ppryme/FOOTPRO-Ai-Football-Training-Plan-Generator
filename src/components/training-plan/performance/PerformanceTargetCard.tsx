import type { PerformanceTarget } from "@/types/training-plan";
import Card from "@/components/ui/Card";

export default function PerformanceTargetCard({ target }: { target: PerformanceTarget }) {
  return (
    <Card padding="none" className="flex min-w-0 flex-col gap-3 p-4 sm:p-6">
      <h4 className="text-sm font-medium text-text-muted break-words">{target.metric}</h4>
      <p className="font-display text-lg font-bold text-primary break-words sm:text-xl">{target.target}</p>
      <dl className="mt-auto flex flex-col gap-2.5">
        <div>
          <dt className="text-xs font-medium text-text-dimmed">How it’s measured</dt>
          <dd className="text-sm text-text-muted break-words">{target.measurement}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-text-dimmed">Timeframe</dt>
          <dd className="text-sm text-text-muted break-words">{target.timeframe}</dd>
        </div>
      </dl>
    </Card>
  );
}