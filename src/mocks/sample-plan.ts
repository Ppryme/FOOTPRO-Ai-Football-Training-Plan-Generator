import type { PositionTrainingPlan } from "@/types/training-plan";

// Temporary test data: delete once real plans are being generated.
export const samplePlan: PositionTrainingPlan = {
  title: "6-Week Defensive Midfielder Development Plan",
  category: "position",
  position: "DMF",
  overview:
    "A structured plan to sharpen your positioning, ball retention and work rate as the player who shields the back line and links defence to attack.",
  roleDescription:
    "The defensive midfielder protects the centre-backs, wins the ball back in front of the defence and starts attacks with simple, accurate passing. You set the team’s tempo from deep.",
  playingPrinciples: [
    "Stay compact and screen the space in front of the back line",
    "Scan before receiving so your first touch can face forward",
    "Win the ball, then recycle it quickly and safely",
    "Cover for full-backs when they push forward",
  ],
  objectives: [
    "Improve defensive positioning and anticipation",
    "Raise passing accuracy under pressure",
    "Build the stamina to cover ground for 90 minutes",
  ],
  inputs: {
    level: "intermediate",
    trainingDaysPerWeek: 4,
    equipment: ["Football", "Cones", "Resistance bands"],
    ageRange: "18-25",
    weaknesses: ["Scanning", "Stamina"],
  },
  developmentAreas: [
    {
      name: "Scanning and awareness",
      category: "tactical",
      importance:
        "Knowing where opponents and teammates are before the ball arrives lets you turn and play forward instead of backwards.",
      improvementAdvice: [
        "Check both shoulders at least twice before receiving",
        "Name the free player out loud during small-sided games",
      ],
      relatedExerciseIds: ["ex-scan-passing", "ex-positioning-shadow"],
    },
    {
      name: "Passing and distribution",
      category: "technical",
      importance: "Quick, accurate passes under pressure keep your team’s attacks flowing.",
      improvementAdvice: [
        "Use the inside of the foot for short passes and keep the ankle locked",
        "Alternate between one-touch and two-touch passing",
      ],
      relatedExerciseIds: ["ex-scan-passing", "ex-missing-id"],
    },
    {
      name: "Stamina and physicality",
      category: "physical",
      importance: "The role covers more ground than almost any other, so repeated high-intensity efforts matter.",
      improvementAdvice: ["Build a base with two steady runs a week", "Add shuttle runs once the base feels easy"],
      relatedExerciseIds: ["ex-shuttle"],
    },
  ],
  exercises: [
    {
      id: "ex-scan-passing",
      name: "Scan-and-pass square",
      category: "tactical",
      objective: "Train scanning before receiving, then play a quick forward pass.",
      instructions: [
        "Set up a 10 m square with a cone at each corner and a partner at two of them.",
        "Check both shoulders as the pass comes in.",
        "Take your first touch away from pressure and pass to the free corner.",
      ],
      sets: 4,
      reps: 10,
      restIntervalSeconds: 60,
      keyPoints: ["Head up before the ball arrives", "First touch sets up the next pass"],
    },
    {
      id: "ex-positioning-shadow",
      name: "Shadow defending",
      category: "tactical",
      objective: "Practise staying goal-side and screening passing lanes.",
      instructions: [
        "Pair up with a partner who dribbles across a 20 m channel.",
        "Mirror their movement, keeping your body between them and the goal.",
        "Hold your position without diving in.",
      ],
      sets: 3,
      durationMinutes: 4,
      restIntervalSeconds: 90,
      keyPoints: ["Low centre of gravity", "Side-on stance", "Patience over lunging"],
    },
    {
      id: "ex-shuttle",
      name: "Shuttle runs",
      category: "physical",
      objective: "Build repeated high-intensity running capacity.",
      instructions: ["Mark cones at 10 m, 20 m and 30 m.", "Sprint to each cone and back without stopping."],
      sets: 5,
      reps: 3,
      restIntervalSeconds: 120,
      keyPoints: ["Drive off the back foot when turning"],
    },
  ],
  weeklySchedule: [
    {
      day: "Monday",
      focus: "Tactical awareness",
      durationMinutes: 60,
      restBetweenExercisesSeconds: 90,
      exerciseIds: ["ex-scan-passing", "ex-positioning-shadow"],
    },
    {
      day: "Thursday",
      focus: "Conditioning",
      durationMinutes: 45,
      restBetweenExercisesSeconds: 120,
      exerciseIds: ["ex-shuttle"],
    },
  ],
  performanceTargets: [
    {
      metric: "Passing accuracy",
      target: "85% completed passes",
      measurement: "Count completed passes in a 5-minute pressured passing drill",
      timeframe: "By the end of week 4",
    },
    {
      metric: "Shuttle run time",
      target: "Under 24 seconds",
      measurement: "Time one full 10-20-30 m shuttle",
      timeframe: "By the end of week 6",
    },
  ],
  recovery: {
    sleep: ["Aim for 8–9 hours a night", "Keep a consistent bedtime"],
    rest: ["Take at least one full rest day each week", "Do light mobility work on rest days"],
    additionalAdvice: ["Stop and rest if you feel sharp pain, and see a professional if it continues"],
  },
  nutrition: {
    recommendations: ["Eat carbohydrates and protein within an hour after training", "Include vegetables with most meals"],
    hydration: ["Drink water steadily through the day", "Take a bottle to every session"],
  },
};