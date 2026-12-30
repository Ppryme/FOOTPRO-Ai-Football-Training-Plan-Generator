"use client";

import PageContainer from "@/components/layout/PageContainer";
import TrainingPlanCard from "@/components/training-plan/TrainingPlanCard";
import { samplePlan } from "@/mocks/sample-plan";

export default function PlanPreviewPage() {
  return (
    <PageContainer size="narrow">
      <TrainingPlanCard
        plan={samplePlan}
        onSave={async () => {
          await new Promise((resolve) => setTimeout(resolve, 800)); // fake save
        }}
      />
    </PageContainer>
  );
}