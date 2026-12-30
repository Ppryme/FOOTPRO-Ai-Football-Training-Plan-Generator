import { Dumbbell } from "lucide-react";
import type { Exercise } from "@/types/training-plan";
import PlanSection from "../PlanSection";
import ExerciseCard from "./ExerciseCard";

type ExerciseLibraryProps = {
  exercises: Exercise[];
  /** Ids of the exercises currently expanded. */
  openIds: string[];
  onToggle: (id: string) => void;
  /** Prefix for each card's DOM id (keeps ids unique when several plans are on screen). */
  idPrefix: string;
};

export default function ExerciseLibrary({ exercises, openIds, onToggle, idPrefix }: ExerciseLibraryProps) {
  if (exercises.length === 0) return null;

  return (
    <PlanSection
      title="Exercise library"
      description={`${exercises.length} ${exercises.length === 1 ? "exercise" : "exercises"} · tap one for full instructions`}
      icon={<Dumbbell />}
    >
      <div className="flex flex-col gap-3">
        {exercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            expanded={openIds.includes(exercise.id)}
            onToggle={() => onToggle(exercise.id)}
            domId={`${idPrefix}-${exercise.id}`}
          />
        ))}
      </div>
    </PlanSection>
  );
}