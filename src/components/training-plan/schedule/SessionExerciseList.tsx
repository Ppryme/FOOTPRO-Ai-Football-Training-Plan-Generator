import { ChevronRight } from "lucide-react";
import type { Exercise } from "@/types/training-plan";
import { exerciseSummary, resolveExercises } from "@/utils/utils";

type SessionExerciseListProps = {
  exerciseIds: string[];
  /** The plan's full exercise list; ids are looked up here. */
  exercises: Exercise[];
  /** When provided, each row becomes a button that jumps to the exercise. */
  onSelectExercise?: (id: string) => void;
};

export default function SessionExerciseList({
  exerciseIds,
  exercises,
  onSelectExercise,
}: SessionExerciseListProps) {
  const resolved = resolveExercises(exerciseIds, exercises);

  if (resolved.length === 0) {
    return <p className="text-sm text-text-dimmed">No exercises listed for this session.</p>;
  }

  return (
    <ol role="list" className="flex flex-col divide-y divide-dark-border overflow-hidden rounded-control border border-dark-border">
      {resolved.map((exercise, i) => {
        const summary = exerciseSummary(exercise);
        const content = (
          <>
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-xs text-text-muted"
            >
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-text-main line-clamp-2 sm:truncate">{exercise.name}</span>
              {summary && <span className="block text-xs text-text-dimmed">{summary}</span>}
            </span>
            {onSelectExercise && (
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-text-dimmed" />
            )}
          </>
        );

        return (
          <li key={`${exercise.id}-${i}`}>
            {onSelectExercise ? (
              <button
                type="button"
                onClick={() => onSelectExercise(exercise.id)}
                className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:gap-3 sm:px-3.5"
              >
                {content}
              </button>
            ) : (
              <div className="flex items-center gap-2.5 px-3 py-2.5 sm:gap-3 sm:px-3.5">{content}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}