import BulletList from "../BulletList";

export default function ExerciseInstructions({ instructions }: { instructions: string[] }) {
  if (instructions.length === 0) return null;

  return (
    <div className="flex flex-col gap-2.5">
      <h5 className="text-sm font-medium">Instructions</h5>
      <BulletList ordered items={instructions} />
    </div>
  );
}