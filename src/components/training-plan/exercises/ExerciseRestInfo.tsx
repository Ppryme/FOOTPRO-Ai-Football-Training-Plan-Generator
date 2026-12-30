import { Timer } from "lucide-react";
import { formatSeconds } from "@/utils/utils";

type ExerciseRestInfoProps = {
  seconds: number;
  /** e.g. "Rest between exercises" when used for a whole session. */
  label?: string;
};

export default function ExerciseRestInfo({ seconds, label = "Rest between sets" }: ExerciseRestInfoProps) {
  return (
    <p className="flex items-start gap-2 text-sm text-text-muted sm:items-center">
      <Timer aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-text-dimmed sm:mt-0" />
      <span className="min-w-0 break-words">
        {label}: <span className="font-medium text-text-main">{formatSeconds(seconds)}</span>
      </span>
    </p>
  );
}