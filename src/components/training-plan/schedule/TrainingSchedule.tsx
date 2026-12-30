import { CalendarDays } from "lucide-react";
import type { Exercise, TrainingSession } from "@/types/training-plan";
import PlanSection from "../PlanSection";
import { formatMinutes } from "@/utils/utils";
import TrainingSessionCard from "./TrainingSessionCard";

type TrainingScheduleProps = {
  sessions: TrainingSession[];
  exercises: Exercise[];
  onSelectExercise?: (id: string) => void;
};

export default function TrainingSchedule({ sessions, exercises, onSelectExercise }: TrainingScheduleProps) {
  if (sessions.length === 0) return null;

  const totalMinutes = sessions.reduce((sum, s) => sum + s.durationMinutes, 0);

  return (
    <PlanSection
      title="Weekly schedule"
      description={`${sessions.length} ${sessions.length === 1 ? "session" : "sessions"} · ${formatMinutes(totalMinutes)} per week`}
      icon={<CalendarDays />}
    >
      <div className="flex flex-col gap-4">
        {sessions.map((session, i) => (
          <TrainingSessionCard
            key={`${i}-${session.day}`}
            session={session}
            exercises={exercises}
            onSelectExercise={onSelectExercise}
          />
        ))}
      </div>
    </PlanSection>
  );
}