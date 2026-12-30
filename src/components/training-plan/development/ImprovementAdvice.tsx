import BulletList from "../BulletList";

export default function ImprovementAdvice({ advice }: { advice: string[] }) {
  if (advice.length === 0) return null;

  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-xs font-medium text-text-dimmed">How to improve</p>
      <BulletList items={advice} marker="check" />
    </div>
  );
}