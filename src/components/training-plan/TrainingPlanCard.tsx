"use client";

import { useId, useState } from "react";
import type { PositionTrainingPlan } from "@/types/training-plan";
import { cn } from "@/lib/cn";
import TrainingPlanActions from "./actions/TrainingPlanActions";
import DevelopmentAreas from "./development/DevelopmentAreas";
import ExerciseLibrary from "./exercises/ExerciseLibrary";
import NutritionGuidance from "./nutrition/NutritionGuidance";
import PositionOverview from "./overview/PositionOverview";
import PerformanceTargets from "./performance/PerformanceTargets";
import RecoveryGuidance from "./recovery/RecoveryGuidance";
import TrainingSchedule from "./schedule/TrainingSchedule";
import TrainingPlanHeader from "./TrainingPlanHeader";

type TrainingPlanCardProps = {
  plan: PositionTrainingPlan;
  /** Omit to hide the Save button. */
  onSave?: () => void | Promise<void>;
  saved?: boolean;
  className?: string;
};

export default function TrainingPlanCard({ plan, onSave, saved, className }: TrainingPlanCardProps) {
  const idPrefix = useId();
  const [openExerciseIds, setOpenExerciseIds] = useState<string[]>([]);

  function toggleExercise(id: string) {
    setOpenExerciseIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  // Used by the development areas and schedule: open the exercise and scroll to it
  function revealExercise(id: string) {
    setOpenExerciseIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document
        .getElementById(`${idPrefix}-${id}`)
        ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  }

  return (
    <article aria-label={plan.title} className={cn("flex w-full min-w-0 flex-col gap-7 sm:gap-10", className)}>
      <TrainingPlanHeader
        plan={plan}
        actions={<TrainingPlanActions plan={plan} onSave={onSave} saved={saved} />}
      />

      <PositionOverview
        position={plan.position}
        roleDescription={plan.roleDescription}
        playingPrinciples={plan.playingPrinciples}
        objectives={plan.objectives}
      />

      <DevelopmentAreas
        areas={plan.developmentAreas}
        exercises={plan.exercises}
        onSelectExercise={revealExercise}
      />

      <ExerciseLibrary
        exercises={plan.exercises}
        openIds={openExerciseIds}
        onToggle={toggleExercise}
        idPrefix={idPrefix}
      />

      {plan.weeklySchedule?.length ? (
        <TrainingSchedule
          sessions={plan.weeklySchedule}
          exercises={plan.exercises}
          onSelectExercise={revealExercise}
        />
      ) : null}

      <PerformanceTargets targets={plan.performanceTargets} />
      <RecoveryGuidance recovery={plan.recovery} />
      <NutritionGuidance nutrition={plan.nutrition} />
    </article>
  );
}