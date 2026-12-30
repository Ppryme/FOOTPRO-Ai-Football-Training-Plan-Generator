import type { Position } from "@/types/training-plan";
import Card from "@/components/ui/Card";
import { positionLabels } from "@/utils/utils";

type PositionRoleProps = {
  position: Position;
  roleDescription: string;
};

export default function PositionRole({ position, roleDescription }: PositionRoleProps) {
  return (
    <Card padding="md" className="flex flex-col gap-2">
      <h4 className="font-display text-base font-semibold">
        Your role as a {positionLabels[position].toLowerCase()}
      </h4>
      <p className="text-sm leading-6 text-text-muted">{roleDescription}</p>
    </Card>
  );
}