import type { PerformanceTarget } from "@/types/training-plan";
import Card from "@/components/ui/Card";

export default function PerformanceTargetCard({ target }: { target: PerformanceTarget }) {
  return (
    <Card padding="md" className="flex flex-col gap-3">
      <h4 className="text-sm font-medium text-text-muted">{target.metric}</h4>
      <p className="font-display text-xl font-bold text-primary">{target.target}</p>
      <dl className="mt-auto flex flex-col gap-2.5">
        <div>
          <dt className="text-xs font-medium text-text-dimmed">How it’s measured</dt>
          <dd className="text-sm text-text-muted">{target.measurement}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-text-dimmed">Timeframe</dt>
          <dd className="text-sm text-text-muted">{target.timeframe}</dd>
        </div>
      </dl>
    </Card>
  );
}