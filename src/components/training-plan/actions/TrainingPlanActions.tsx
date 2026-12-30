import type { PositionTrainingPlan } from "@/types/training-plan";
import CopyPlanButton from "./CopyPlanButton";
import SavePlanButton from "./SavePlanButton";

type TrainingPlanActionsProps = {
  plan: PositionTrainingPlan;
  /** Omit to hide the Save button (e.g. when the user isn't signed in yet). */
  onSave?: () => void | Promise<void>;
  saved?: boolean;
};

export default function TrainingPlanActions({ plan, onSave, saved }: TrainingPlanActionsProps) {
  return (
    <div className="relative flex flex-wrap items-center gap-2">
      {onSave && <SavePlanButton onSave={onSave} saved={saved} />}
      <CopyPlanButton plan={plan} />
    </div>
  );
}