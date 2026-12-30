import type { Position } from "@/types/training-plan";
import Card from "@/components/ui/Card";
import { positionLabels } from "@/utils/utils";

type PositionRoleProps = {
  position: Position;
  roleDescription: string;
};

export default function PositionRole({ position, roleDescription }: PositionRoleProps) {
  return (
    <Card padding="none" className="flex min-w-0 flex-col gap-2 p-4 sm:p-6">
      <h4 className="font-display text-base font-semibold break-words">
        Your role as a {positionLabels[position].toLowerCase()}
      </h4>
      <p className="text-sm leading-6 text-text-muted break-words">{roleDescription}</p>
    </Card>
  );
}