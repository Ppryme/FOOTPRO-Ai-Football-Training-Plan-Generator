/* =========================================
   1. GENERATION CATEGORIES
========================================= */

export type GenerationCategory =
  | "position"
  | "skill"
  | "fitness"
  | "ability";


export type Position =
  | "GK"
  | "CB"
  | "LB"
  | "RB"
  | "DMF"
  | "CMF"
  | "AMF"
  | "LWF"
  | "RWF"
  | "SS"
  | "CF";

export type DevelopmentCategory =
  | "tactical"
  | "technical"
  | "physical"
  | "mental";


/* =========================================
   2. USER INPUTS
========================================= */

export type PlayerLevel =
  | "beginner"
  | "intermediate"
  | "advanced";

export type PlanInputs = {
  level: PlayerLevel;
  trainingDaysPerWeek?: number;
  equipment: string[];
  ageRange?: string;
  weaknesses?: string[];
};


/* =========================================
   3. EXERCISES
========================================= */

export type Exercise = {
  id: string;
  name: string;
  category: DevelopmentCategory;
  objective: string;
  instructions: string[];

  sets?: number;
  reps?: number;
  durationMinutes?: number;

  restIntervalSeconds: number;
  keyPoints: string[];
};


/* =========================================
   4. DEVELOPMENT AREAS
========================================= */

export type DevelopmentArea = {
  name: string;
  category: DevelopmentCategory;
  importance: string;
  improvementAdvice: string[];
  relatedExerciseIds: string[];
};


/* =========================================
   5. TRAINING SESSIONS
========================================= */

export type TrainingSession = {
  day: string;
  focus: string;
  durationMinutes: number;
  restBetweenExercisesSeconds: number;
  exerciseIds: string[];
};


/* =========================================
   6. PERFORMANCE TARGETS
========================================= */

export type PerformanceTarget = {
  metric: string;
  target: string;
  measurement: string;
  timeframe: string;
};


/* =========================================
   7. POSITION TRAINING PLAN
========================================= */

export type PositionTrainingPlan = {
  title: string;
  category: "position";
  position: Position;

  overview: string;
  roleDescription: string;
  playingPrinciples: string[];

  objectives: string[];
  inputs: PlanInputs;

  developmentAreas: DevelopmentArea[];
  exercises: Exercise[];

  weeklySchedule?: TrainingSession[] | null;

  performanceTargets: PerformanceTarget[];

  recovery: {
    sleep: string[];
    rest: string[];
    additionalAdvice: string[];
  };

  nutrition: {
    recommendations: string[];
    hydration: string[];
  };
};


/* =========================================
   8. TRAINING PLAN
========================================= */

export type TrainingPlan = PositionTrainingPlan;