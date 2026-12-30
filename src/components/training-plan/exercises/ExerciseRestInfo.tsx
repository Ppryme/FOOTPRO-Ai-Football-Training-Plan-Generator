import { Timer } from "lucide-react";
import { formatSeconds } from "@/utils/utils";

type ExerciseRestInfoProps = {
  seconds: number;
  /** e.g. "Rest between exercises" when used for a whole session. */
  label?: string;
};

export default function ExerciseRestInfo({ seconds, label = "Rest between sets" }: ExerciseRestInfoProps) {
  return (
    <p className="flex items-center gap-2 text-sm text-text-muted">
      <Timer aria-hidden="true" className="size-4 text-text-dimmed" />
      <span>
        {label}: <span className="font-medium text-text-main">{formatSeconds(seconds)}</span>
      </span>
    </p>
  );
}