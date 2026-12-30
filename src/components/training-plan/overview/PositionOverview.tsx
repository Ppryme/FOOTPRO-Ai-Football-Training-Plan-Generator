import { Compass } from "lucide-react";
import type { Position } from "@/types/training-plan";
import PlanSection from "../PlanSection";
import PlanObjectives from "./PlanObjectives";
import PlayingPrinciples from "./PlayingPrinciples";
import PositionRole from "./PositionRole";

type PositionOverviewProps = {
  position: Position;
  roleDescription: string;
  playingPrinciples: string[];
  objectives: string[];
};

export default function PositionOverview({
  position,
  roleDescription,
  playingPrinciples,
  objectives,
}: PositionOverviewProps) {
  return (
    <PlanSection title="Position overview" description="What the role demands and what you’re aiming for" icon={<Compass />}>
      <PositionRole position={position} roleDescription={roleDescription} />
      <div className="grid gap-4 sm:grid-cols-2">
        <PlayingPrinciples principles={playingPrinciples} />
        <PlanObjectives objectives={objectives} />
      </div>
    </PlanSection>
  );
}