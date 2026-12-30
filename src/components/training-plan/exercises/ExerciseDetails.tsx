type ExerciseDetailsProps = {
  sets?: number;
  reps?: number;
  durationMinutes?: number;
};

export default function ExerciseDetails({ sets, reps, durationMinutes }: ExerciseDetailsProps) {
  const stats: { label: string; value: string }[] = [];
  if (sets !== undefined) stats.push({ label: "Sets", value: String(sets) });
  if (reps !== undefined) stats.push({ label: "Reps", value: String(reps) });
  if (durationMinutes !== undefined) stats.push({ label: "Duration", value: `${durationMinutes} min` });

  if (stats.length === 0) return null;

  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(5.5rem,1fr))] gap-2">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-control bg-white/4 px-3 py-2">
          <dt className="text-xs text-text-dimmed">{stat.label}</dt>
          <dd className="font-display text-lg font-semibold">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}