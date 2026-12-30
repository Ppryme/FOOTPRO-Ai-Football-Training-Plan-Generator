import type { DevelopmentArea, Exercise } from "@/types/training-plan";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import DevelopmentCategoryBadge from "./DevelopmentCategoryBadge";
import ImprovementAdvice from "./ImprovementAdvice";

type DevelopmentAreaCardProps = {
  area: DevelopmentArea;
  /** Already resolved from area.relatedExerciseIds. */
  relatedExercises: Pick<Exercise, "id" | "name">[];
  /** When provided, related exercises become buttons. */
  onSelectExercise?: (id: string) => void;
};

export default function DevelopmentAreaCard({
  area,
  relatedExercises,
  onSelectExercise,
}: DevelopmentAreaCardProps) {
  return (
    <Card padding="md" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h4 className="font-display text-base font-semibold">{area.name}</h4>
        <DevelopmentCategoryBadge category={area.category} />
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium text-text-dimmed">Why it matters</p>
        <p className="text-sm leading-6 text-text-muted">{area.importance}</p>
      </div>

      <ImprovementAdvice advice={area.improvementAdvice} />

      {relatedExercises.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-text-dimmed">Related exercises</p>
          <div className="flex flex-wrap gap-2">
            {relatedExercises.map((exercise) =>
              onSelectExercise ? (
                <button
                  key={exercise.id}
                  type="button"
                  onClick={() => onSelectExercise(exercise.id)}
                  className="inline-flex h-8 items-center rounded-full border border-primary/25 bg-primary/10 px-3 text-sm text-primary transition-colors hover:bg-primary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {exercise.name}
                </button>
              ) : (
                <Badge key={exercise.id} variant="mint">
                  {exercise.name}
                </Badge>
              ),
            )}
          </div>
        </div>
      )}
    </Card>
  );
}