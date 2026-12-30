import { TrendingUp } from "lucide-react";
import type { DevelopmentArea, Exercise } from "@/types/training-plan";
import PlanSection from "../PlanSection";
import { resolveExercises } from "@/utils/utils";
import DevelopmentAreaCard from "./DevelopmentAreaCard";

type DevelopmentAreasProps = {
  areas: DevelopmentArea[];
  /** The full exercise list, used to resolve each area's related exercise ids. */
  exercises: Exercise[];
  onSelectExercise?: (id: string) => void;
};

export default function DevelopmentAreas({ areas, exercises, onSelectExercise }: DevelopmentAreasProps) {
  if (areas.length === 0) return null;

  return (
    <PlanSection title="Development areas" description="What to work on, and why it matters" icon={<TrendingUp />}>
      <div className="flex flex-col gap-4">
        {areas.map((area, i) => (
          <DevelopmentAreaCard
            key={`${i}-${area.name}`}
            area={area}
            relatedExercises={resolveExercises(area.relatedExerciseIds, exercises)}
            onSelectExercise={onSelectExercise}
          />
        ))}
      </div>
    </PlanSection>
  );
}