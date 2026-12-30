import { Gauge } from "lucide-react";
import type { PerformanceTarget } from "@/types/training-plan";
import PlanSection from "../PlanSection";
import PerformanceTargetCard from "./PerformanceTargetCard";

export default function PerformanceTargets({ targets }: { targets: PerformanceTarget[] }) {
  if (targets.length === 0) return null;

  return (
    <PlanSection title="Performance targets" description="Measurable goals to track your progress" icon={<Gauge />}>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
        {targets.map((target, i) => (
          <PerformanceTargetCard key={`${i}-${target.metric}`} target={target} />
        ))}
      </div>
    </PlanSection>
  );
}