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

export type ThemePreset =
  | 'vijtry-liquid'
  | 'industrial'
  | 'monochrome'
  | 'brutalist'
  | 'neo-brutalism'
  | 'bauhaus'
  | 'swiss-style'
  | 'grid-based'
  | 'wireframe'
  | 'deconstructivism'
  | 'anti-design'
  | 'bento'
  | 'flat-design'
  | 'modernism'
  | 'minimalistic'
  | 'exaggerated-minimalism'
  | 'japandi'
  | 'wabi-sabi'
  | 'scandinavian';

export type EffortScale = 'RPE' | 'RIR';

export type ProgressionModel = 'double' | 'linear';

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

// W=Warm-up, N=Working, D=Drop Set, F=To Failure, RP=Rest-Pause, MYO=Myo-Reps, P=Partials
export type SetType = 'W' | 'N' | 'D' | 'F' | 'RP' | 'MYO' | 'P';

export type LoadModifier = 'standard' | 'weighted' | 'assisted';
export type FormQuality = 'Clean' | 'Grind' | 'Form Breakdown' | 'Joint Tight/Pain';

export interface WorkoutSetLog {
  id: string;
  setNumber: number;
  type: SetType;
  weight: number; // in kg or lbs
  reps: number;
  durationSec?: number; // for time-based like plank
  rpe?: number; // 6.0 - 10.0
  rir?: number; // 5 - 0 Reps in Reserve
  tempo?: string; // E-P-C-T e.g. '3-1-1-0'
  actualRestSec?: number; // auto-populated or manual
  sideMode?: 'bilateral' | 'unilateral';
  leftReps?: number;
  rightReps?: number;
  loadModifier?: LoadModifier;
  gripStance?: string; // Standard, Wide, Close, Neutral, Paused, Slow Eccentric
  formQuality?: FormQuality;
  setNote?: string;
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
  progressionModel?: ProgressionModel;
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

export interface BodyMeasurementLog {
  id: string;
  date: string; // YYYY-MM-DD
  chestCm: number;
  waistCm: number;
  shouldersCm: number;
  leftArmCm: number;
  rightArmCm: number;
  leftThighCm: number;
  rightThighCm: number;
  calvesCm: number;
  note?: string;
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
