import { ChevronDown } from "lucide-react";
import type { Exercise } from "@/types/training-plan";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import DevelopmentCategoryBadge from "../development/DevelopmentCategoryBadge";
import { exerciseSummary } from "@/utils/utils";
import ExerciseDetails from "./ExerciseDetails";
import ExerciseInstructions from "./ExerciseInstructions";
import ExerciseKeyPoints from "./ExerciseKeyPoints";
import ExerciseRestInfo from "./ExerciseRestInfo";

type ExerciseCardProps = {
  exercise: Exercise;
  expanded: boolean;
  onToggle: () => void;
  /** Unique DOM id, so other parts of the plan can scroll to this card. */
  domId: string;
};

export default function ExerciseCard({ exercise, expanded, onToggle, domId }: ExerciseCardProps) {
  const panelId = `${domId}-panel`;
  const summary = exerciseSummary(exercise);

  return (
    <Card id={domId} padding="none" className="min-w-0 scroll-mt-4 overflow-hidden">
      <h4>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-start gap-2.5 p-3.5 text-left transition-colors hover:bg-white/3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:gap-3 sm:p-5"
        >
          <span className="flex min-w-0 flex-1 flex-col gap-1.5">
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-display text-base font-semibold break-words">{exercise.name}</span>
              <DevelopmentCategoryBadge category={exercise.category} size="sm" />
            </span>
            <span className="text-sm leading-6 text-text-muted break-words">{exercise.objective}</span>
            {summary && <span className="text-xs text-text-dimmed">{summary}</span>}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "mt-1 size-5 shrink-0 text-text-dimmed transition-transform duration-200 motion-reduce:transition-none",
              expanded && "rotate-180",
            )}
          />
        </button>
      </h4>

      {/* Height animates between 0fr and 1fr; `inert` keeps hidden content out of the tab order */}
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none",
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div id={panelId} inert={!expanded} className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-4 border-t border-dark-border p-3.5 sm:gap-5 sm:p-5">
            <ExerciseDetails
              sets={exercise.sets}
              reps={exercise.reps}
              durationMinutes={exercise.durationMinutes}
            />
            <ExerciseInstructions instructions={exercise.instructions} />
            <ExerciseKeyPoints keyPoints={exercise.keyPoints} />
            <ExerciseRestInfo seconds={exercise.restIntervalSeconds} />
          </div>
        </div>
      </div>
    </Card>
  );
}