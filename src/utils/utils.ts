import type {
  DevelopmentCategory,
  Exercise,
  GenerationCategory,
  Position,
  PositionTrainingPlan,
} from "@/types/training-plan";

export const positionLabels: Record<Position, string> = {
  GK: "Goalkeeper",
  CB: "Centre-back",
  LB: "Left-back",
  RB: "Right-back",
  DMF: "Defensive midfielder",
  CMF: "Central midfielder",
  AMF: "Attacking midfielder",
  LWF: "Left winger",
  RWF: "Right winger",
  SS: "Second striker",
  CF: "Centre-forward",
};

export const categoryLabels: Record<GenerationCategory, string> = {
  position: "Position training",
  skill: "Skill training",
  fitness: "Fitness training",
  ability: "Ability training",
};

export const developmentCategoryLabels: Record<DevelopmentCategory, string> = {
  tactical: "Tactical",
  technical: "Technical",
  physical: "Physical",
  mental: "Mental",
};

export function formatSeconds(total: number) {
  if (total < 60) return `${total} sec`;
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return seconds ? `${minutes} min ${seconds} sec` : `${minutes} min`;
}

export function formatMinutes(total: number) {
  if (total < 60) return `${total} min`;
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return minutes ? `${hours} h ${minutes} min` : `${hours} h`;
}

/** e.g. "3 × 10 · 15 min". Empty string when the exercise has none of the three. */
export function exerciseSummary(e: Pick<Exercise, "sets" | "reps" | "durationMinutes">) {
  const parts: string[] = [];
  if (e.sets !== undefined && e.reps !== undefined) parts.push(`${e.sets} × ${e.reps}`);
  else if (e.sets !== undefined) parts.push(`${e.sets} sets`);
  else if (e.reps !== undefined) parts.push(`${e.reps} reps`);
  if (e.durationMinutes !== undefined) parts.push(`${e.durationMinutes} min`);
  return parts.join(" · ");
}

/** Looks exercises up by id, keeping the order. Ids the model made up are dropped. */
export function resolveExercises(ids: string[], exercises: Exercise[]) {
  const byId = new Map(exercises.map((e) => [e.id, e]));
  return ids.flatMap((id) => {
    const exercise = byId.get(id);
    return exercise ? [exercise] : [];
  });
}

/** Plain-text version of the whole plan, used by the Copy button. */
export function formatPlanAsText(plan: PositionTrainingPlan): string {
  const out: string[] = [];
  const heading = (text: string) => out.push("", text.toUpperCase());
  const bullets = (items: string[]) => items.forEach((item) => out.push(`- ${item}`));

  out.push(
    plan.title,
    `${positionLabels[plan.position]} (${plan.position}) · ${categoryLabels[plan.category]}`,
    "",
    plan.overview,
  );

  heading("Your role");
  out.push(plan.roleDescription);

  heading("Playing principles");
  bullets(plan.playingPrinciples);

  heading("Objectives");
  bullets(plan.objectives);

  if (plan.developmentAreas.length) {
    heading("Development areas");
    plan.developmentAreas.forEach((area) => {
      out.push("", `${area.name} (${developmentCategoryLabels[area.category]})`);
      out.push(`Why it matters: ${area.importance}`);
      bullets(area.improvementAdvice);
    });
  }

  if (plan.exercises.length) {
    heading("Exercises");
    plan.exercises.forEach((exercise, i) => {
      const summary = exerciseSummary(exercise);
      out.push("", `${i + 1}. ${exercise.name}${summary ? ` (${summary})` : ""}`);
      out.push(`Objective: ${exercise.objective}`);
      exercise.instructions.forEach((step, n) => out.push(`   ${n + 1}) ${step}`));
      out.push(`Rest: ${formatSeconds(exercise.restIntervalSeconds)}`);
      if (exercise.keyPoints.length) {
        out.push("Key points:");
        bullets(exercise.keyPoints);
      }
    });
  }

  if (plan.weeklySchedule?.length) {
    heading("Weekly schedule");
    plan.weeklySchedule.forEach((session) => {
      out.push("", `${session.day}: ${session.focus} (${formatMinutes(session.durationMinutes)})`);
      resolveExercises(session.exerciseIds, plan.exercises).forEach((exercise, i) =>
        out.push(`  ${i + 1}. ${exercise.name}`),
      );
      out.push(`  Rest between exercises: ${formatSeconds(session.restBetweenExercisesSeconds)}`);
    });
  }

  if (plan.performanceTargets.length) {
    heading("Performance targets");
    plan.performanceTargets.forEach((t) =>
      out.push(`- ${t.metric}: ${t.target} (${t.measurement}; ${t.timeframe})`),
    );
  }

  heading("Recovery");
  if (plan.recovery.sleep.length) {
    out.push("Sleep:");
    bullets(plan.recovery.sleep);
  }
  if (plan.recovery.rest.length) {
    out.push("Rest:");
    bullets(plan.recovery.rest);
  }
  if (plan.recovery.additionalAdvice.length) {
    out.push("Additional advice:");
    bullets(plan.recovery.additionalAdvice);
  }

  heading("Nutrition");
  if (plan.nutrition.recommendations.length) {
    out.push("Recommendations:");
    bullets(plan.nutrition.recommendations);
  }
  if (plan.nutrition.hydration.length) {
    out.push("Hydration:");
    bullets(plan.nutrition.hydration);
  }

  return out.join("\n").trim();
}