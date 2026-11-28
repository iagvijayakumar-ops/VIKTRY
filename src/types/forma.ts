export type MuscleGroup = 
  | 'Chest' 
  | 'Back' 
  | 'Shoulders' 
  | 'Biceps' 
  | 'Triceps' 
  | 'Forearms' 
  | 'Quadriceps' 
  | 'Hamstrings' 
  | 'Glutes' 
  | 'Calves' 
  | 'Abs';

export type Equipment = 
  | 'Barbell' 
  | 'Dumbbell' 
  | 'Cable' 
  | 'Machine' 
  | 'Smith Machine'
  | 'Pull-Up Bar'
  | 'Bodyweight' 
  | 'EZ-Bar' 
  | 'Other';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  secondaryMuscles?: MuscleGroup[];
  equipment: Equipment;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  instructions: string[];
  breathingCue: string;
  commonMistakes: string[];
  defaultSets: number;
  defaultReps: string;
  recommendedRestSeconds: number;
  mediaUrl?: string;
  localGif?: string;
  cdnFallback?: string;
  svgIconName?: string;
}

export interface ProgramExercise {
  exerciseId: string;
  sets: number;
  repRange: string;
  restSeconds: number;
  notes?: string;
}

export interface WorkoutDay {
  dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  splitTitle: string;
  isRestDay: boolean;
  description: string;
  exercises: ProgramExercise[];
}

export type SetType = 'W' | 'N' | 'D' | 'F' | 'RP'; // Warmup, Normal, Drop, Failure, Rest-Pause

export interface WorkoutSetLog {
  id: string;
  setNumber: number;
  type: SetType;
  weight: number; // in kg or lbs
  reps: number;
  durationSec?: number; // for time-based like plank
  rpe?: number;
  completed: boolean;
  previousWeight?: number;
  previousReps?: number;
}

export interface WorkoutExerciseLog {
  id: string;
  exerciseId: string;
  exerciseName: string;
  muscleGroup: MuscleGroup;
  sets: WorkoutSetLog[];
  supersetGroupId?: string;
  skipped: boolean;
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  dayOfWeek: string;
  splitTitle: string;
  startTime: number;
  endTime?: number;
  durationSeconds: number;
  totalVolume: number; // weight * reps
  completedSetsCount: number;
  exercises: WorkoutExerciseLog[];
  isCompleted: boolean;
  notes?: string;
  pumpRating?: 'Low' | 'Good' | 'Insane';
  jointComfort?: 'Great' | 'Tight' | 'Pain';
  isDeloadSession?: boolean;
}

export type CardioModality = 
  | 'Treadmill Walking' 
  | 'Outdoor Walking' 
  | 'Cycling' 
  | 'Elliptical' 
  | 'Stair Climber' 
  | 'Jogging / Running';

export interface CardioSession {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  modality: CardioModality;
  durationSeconds: number;
  distanceKm: number;
  speedKmh: number;
  inclinePct?: number;
  heartRateAvg?: number;
  estimatedCalories: number;
  notes?: string;
}

export interface BodyMetric {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  sleepHours: number;
  readinessScore: number; // 1 to 5
  hydrationMl: number;
  notes?: string;
}

export interface ProgressPhoto {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  imageUrl: string;
  note?: string;
}

export interface PersonalRecord {
  exerciseId: string;
  exerciseName: string;
  maxWeight: number;
  maxEstimated1RM: number;
  maxVolume: number;
  dateAchieved: string;
}

export interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  avatarUrl: string;
  age: number;
  heightCm: number;
  startingWeightKg: number;
  goalWeightKg?: number;
  fitnessLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  primaryGoal: 'Hypertrophy' | 'Strength' | 'Fat Loss' | 'Endurance' | 'General Fitness';
  unitSystem: 'kg' | 'lbs';
  dailyHydrationTargetMl: number;
  dailyCardioTargetMinutes: number;
  createdAt: string;
}
