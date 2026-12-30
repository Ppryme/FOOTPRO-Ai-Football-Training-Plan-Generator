import { HeartPulse, Lightbulb } from "lucide-react";
import type { PositionTrainingPlan } from "@/types/training-plan";
import GuidanceCard from "../GuidanceCard";
import PlanSection from "../PlanSection";
import RestRecommendations from "./RestRecommendations";
import SleepRecommendations from "./SleepRecommendations";

type RecoveryGuidanceProps = {
  recovery: PositionTrainingPlan["recovery"];
};

export default function RecoveryGuidance({ recovery }: RecoveryGuidanceProps) {
  const { sleep, rest, additionalAdvice } = recovery;
  if (sleep.length + rest.length + additionalAdvice.length === 0) return null;

  return (
    <PlanSection title="Recovery" description="Rest is part of the training" icon={<HeartPulse />}>
      <div className="grid gap-4 sm:grid-cols-2">
        <SleepRecommendations items={sleep} />
        <RestRecommendations items={rest} />
      </div>
      <GuidanceCard title="Additional advice" icon={<Lightbulb />} items={additionalAdvice} />
    </PlanSection>
  );
}