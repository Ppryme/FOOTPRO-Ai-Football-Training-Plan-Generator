import { Utensils } from "lucide-react";
import type { PositionTrainingPlan } from "@/types/training-plan";
import PlanSection from "../PlanSection";
import HydrationGuidance from "./HydrationGuidance";
import NutritionRecommendations from "./NutritionRecommendations";

type NutritionGuidanceProps = {
  nutrition: PositionTrainingPlan["nutrition"];
};

export default function NutritionGuidance({ nutrition }: NutritionGuidanceProps) {
  const { recommendations, hydration } = nutrition;
  if (recommendations.length + hydration.length === 0) return null;

  return (
    <PlanSection title="Nutrition and hydration" description="Fuel for the work you’re putting in" icon={<Utensils />}>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
        <NutritionRecommendations items={recommendations} />
        <HydrationGuidance items={hydration} />
      </div>
    </PlanSection>
  );
}