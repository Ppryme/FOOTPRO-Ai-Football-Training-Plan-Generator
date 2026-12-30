import type { ReactNode } from "react";
import type { PositionTrainingPlan } from "@/types/training-plan";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { categoryLabels, positionLabels } from "@/utils/utils";

type TrainingPlanHeaderProps = {
  plan: Pick<PositionTrainingPlan, "title" | "category" | "position" | "overview" | "inputs">;
  /** Usually <TrainingPlanActions />. */
  actions?: ReactNode;
};

export default function TrainingPlanHeader({ plan, actions }: TrainingPlanHeaderProps) {
  const { level, trainingDaysPerWeek } = plan.inputs;

  return (
    <Card variant="solid" padding="lg" className="relative flex flex-col gap-4 overflow-hidden border-primary/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative flex flex-wrap items-center gap-2">
        <Badge variant="mint">{categoryLabels[plan.category]}</Badge>
        <Badge variant="neutral">
          <span className="font-semibold text-text-main">{plan.position}</span>
          {positionLabels[plan.position]}
        </Badge>
      </div>

      <h2 className="relative font-display text-2xl font-bold sm:text-3xl">{plan.title}</h2>
      <p className="relative leading-7 text-text-muted">{plan.overview}</p>

      <div className="relative flex flex-wrap items-center gap-2">
        <Badge className="capitalize">{level}</Badge>
        {trainingDaysPerWeek !== undefined && (
          <Badge>{trainingDaysPerWeek} days / week</Badge>
        )}
      </div>

      {actions && <div className="relative pt-1">{actions}</div>}
    </Card>
  );
}