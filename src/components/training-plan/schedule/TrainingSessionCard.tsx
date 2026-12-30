import type { Exercise, TrainingSession } from "@/types/training-plan";
import Card from "@/components/ui/Card";
import ExerciseRestInfo from "../exercises/ExerciseRestInfo";
import SessionDuration from "./SessionDuration";
import SessionExerciseList from "./SessionExerciseList";

type TrainingSessionCardProps = {
  session: TrainingSession;
  exercises: Exercise[];
  onSelectExercise?: (id: string) => void;
};

export default function TrainingSessionCard({ session, exercises, onSelectExercise }: TrainingSessionCardProps) {
  return (
    <Card padding="md" className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h4 className="font-display text-base font-semibold">{session.day}</h4>
          <p className="text-sm text-text-muted">{session.focus}</p>
        </div>
        <SessionDuration minutes={session.durationMinutes} />
      </div>

      <SessionExerciseList
        exerciseIds={session.exerciseIds}
        exercises={exercises}
        onSelectExercise={onSelectExercise}
      />

      <ExerciseRestInfo seconds={session.restBetweenExercisesSeconds} label="Rest between exercises" />
    </Card>
  );
}