import { Lightbulb } from "lucide-react";
import BulletList from "../BulletList";

export default function ExerciseKeyPoints({ keyPoints }: { keyPoints: string[] }) {
  if (keyPoints.length === 0) return null;

  return (
    <div className="rounded-control border border-primary/20 bg-primary/5 p-3.5 sm:p-4">
      <h5 className="mb-3 flex items-center gap-2 text-sm font-medium text-primary">
        <Lightbulb aria-hidden="true" className="size-4 shrink-0" />
        Key coaching points
      </h5>
      <BulletList items={keyPoints} marker="check" />
    </div>
  );
}