import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  UserProfile, 
  WorkoutDay, 
  Exercise, 
  WorkoutSession, 
  CardioSession, 
  BodyMetric, 
  WorkoutExerciseLog, 
  WorkoutSetLog,
  CardioModality
} from '../types/forma';
import { 
  INITIAL_USER_PROFILE, 
  FORMA_WORKOUT_DAYS, 
  MASTER_EXERCISES, 
  INITIAL_BODY_METRICS, 
  INITIAL_CARDIO_SESSIONS, 
  INITIAL_WORKOUT_SESSIONS 
} from '../data/initialData';

export type NavTab = 'dashboard' | 'workout' | 'library' | 'progress' | 'profile';

export interface BodyWeightLog {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  note?: string;
}

export interface DailyHabitLog {
  date: string; // YYYY-MM-DD
  waterMl: number;
  proteinG: number;
  sleepHours: number;
}

interface ActiveWorkoutState {
  isActive: boolean;
  dayOfWeek: string;
  splitTitle: string;
  startTime: number;
  elapsedSeconds: number;
  exercises: WorkoutExerciseLog[];
  currentExerciseIndex: number;
}

interface ActiveCardioState {
  isActive: boolean;
  modality: CardioModality;
  startTime: number;
  elapsedSeconds: number;
  distanceKm: number;
  speedKmh: number;
  inclinePct: number;
  heartRateAvg: number;
}

interface RestTimerState {
  isActive: boolean;
  secondsRemaining: number;
  totalSeconds: number;
  exerciseName?: string;
}

interface FormaState {
  // Navigation & UI
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;

  // Profile & Onboarding
  profile: UserProfile;
  isOnboarded: boolean;
  updateProfile: (updates: Partial<UserProfile>) => void;
  completeOnboarding: (profileData: Partial<UserProfile>) => void;

  // Master Data & Custom Programs
  exercises: Exercise[];
  workoutDays: WorkoutDay[];
  addCustomExercise: (exercise: Exercise) => void;
  updateWorkoutDay: (dayOfWeek: string, updates: Partial<WorkoutDay>) => void;

  // History & Logs
  workoutSessions: WorkoutSession[];
  cardioSessions: CardioSession[];
  bodyMetrics: BodyMetric[];
  bodyWeightLogs: BodyWeightLog[];
  dailyHabits: Record<string, DailyHabitLog>;
  exerciseSetupPins: Record<string, string>; // exerciseId -> setupNote
  favorites: string[];
  isPro: boolean;
  toggleIsPro: () => void;

  // Actions for Phase 2
  logBodyWeight: (weightKg: number, date?: string, note?: string) => void;
  deleteBodyWeightLog: (id: string) => void;
  logHabit: (date: string, updates: Partial<DailyHabitLog>) => void;
  saveSetupPin: (exerciseId: string, setupNote: string) => void;

  // Active Workout Session
  activeWorkout: ActiveWorkoutState | null;
  startWorkout: (dayOfWeek: string, splitTitle: string, initialExercises: WorkoutExerciseLog[]) => void;
  updateActiveWorkout: (updates: Partial<ActiveWorkoutState>) => void;
  updateSetLog: (exerciseLogId: string, setId: string, updates: Partial<WorkoutSetLog>) => void;
  addSetToExercise: (exerciseLogId: string) => void;
  removeSetFromExercise: (exerciseLogId: string, setId: string) => void;
  finishActiveWorkout: () => WorkoutSession | null;
  cancelActiveWorkout: () => void;

  // Active Cardio Session
  activeCardio: ActiveCardioState | null;
  startCardio: (modality: CardioModality) => void;
  updateActiveCardio: (updates: Partial<ActiveCardioState>) => void;
  finishActiveCardio: () => CardioSession | null;
  cancelActiveCardio: () => void;
  logManualCardio: (session: Omit<CardioSession, 'id' | 'userId'>) => void;

  // Rest Timer
  restTimer: RestTimerState;
  startRestTimer: (seconds: number, exerciseName?: string) => void;
  stopRestTimer: () => void;
  tickRestTimer: () => void;
  adjustRestTimer: (delta: number) => void;

  // Body Metrics & Hydration
  logBodyMetric: (metric: Omit<BodyMetric, 'id'>) => void;
  addHydration: (amountMl: number) => void;

  // Favorites & Utility
  toggleFavorite: (exerciseId: string) => void;
  resetAllData: () => void;
}

const INITIAL_BODY_WEIGHT_LOGS: BodyWeightLog[] = [
  { id: 'bw-1', date: '2026-11-20', weightKg: 78.5 },
  { id: 'bw-2', date: '2026-11-21', weightKg: 78.4 },
  { id: 'bw-3', date: '2026-11-22', weightKg: 78.6 },
  { id: 'bw-4', date: '2026-11-23', weightKg: 78.3 },
  { id: 'bw-5', date: '2026-11-24', weightKg: 78.2 },
  { id: 'bw-6', date: '2026-11-25', weightKg: 78.1 },
  { id: 'bw-7', date: '2026-11-26', weightKg: 78.0 }
];

export const useFormaStore = create<FormaState>()(
  persist(
    (set, get) => ({
      activeTab: 'dashboard',
      setActiveTab: (tab) => set({ activeTab: tab }),

      profile: INITIAL_USER_PROFILE,
      isOnboarded: true,
      updateProfile: (updates) => set((state) => ({ profile: { ...state.profile, ...updates } })),
      completeOnboarding: (profileData) => set((state) => ({
        profile: { ...state.profile, ...profileData },
        isOnboarded: true
      })),

      exercises: MASTER_EXERCISES,
      workoutDays: FORMA_WORKOUT_DAYS,
      addCustomExercise: (exercise) => set((state) => ({ exercises: [exercise, ...state.exercises] })),
      updateWorkoutDay: (dayOfWeek, updates) => set((state) => ({
        workoutDays: state.workoutDays.map((d) => d.dayOfWeek === dayOfWeek ? { ...d, ...updates } : d)
      })),

      workoutSessions: INITIAL_WORKOUT_SESSIONS,
      cardioSessions: INITIAL_CARDIO_SESSIONS,
      bodyMetrics: INITIAL_BODY_METRICS,
      bodyWeightLogs: INITIAL_BODY_WEIGHT_LOGS,
      dailyHabits: {
        '2026-11-26': { date: '2026-11-26', waterMl: 2500, proteinG: 140, sleepHours: 7.5 }
      },
      exerciseSetupPins: {
        'barbell-bench-press': 'Bench notch #4 · Medium grip',
        'lat-pulldown': 'Knee pad notch #3 · Wide bar'
      },
      favorites: ['barbell-bench-press', 'barbell-squat', 'romanian-deadlift', 'lat-pulldown'],
      isPro: true,
      toggleIsPro: () => set((state) => ({ isPro: !state.isPro })),

      logBodyWeight: (weightKg, targetDate, note) => set((state) => {
        const date = targetDate || new Date().toISOString().split('T')[0];
        const existingIdx = state.bodyWeightLogs.findIndex((l) => l.date === date);
        let updatedLogs = [...state.bodyWeightLogs];
        if (existingIdx >= 0) {
          updatedLogs[existingIdx] = { ...updatedLogs[existingIdx], weightKg, note };
        } else {
          updatedLogs.push({ id: `bw-${Date.now()}`, date, weightKg, note });
        }
        updatedLogs.sort((a, b) => a.date.localeCompare(b.date));
        return { bodyWeightLogs: updatedLogs };
      }),

      deleteBodyWeightLog: (id) => set((state) => ({
        bodyWeightLogs: state.bodyWeightLogs.filter((l) => l.id !== id)
      })),

      logHabit: (date, updates) => set((state) => {
        const current = state.dailyHabits[date] || { date, waterMl: 0, proteinG: 0, sleepHours: 7.5 };
        return {
          dailyHabits: {
            ...state.dailyHabits,
            [date]: { ...current, ...updates }
          }
        };
      }),

      saveSetupPin: (exerciseId, setupNote) => set((state) => ({
        exerciseSetupPins: {
          ...state.exerciseSetupPins,
          [exerciseId]: setupNote
        }
      })),

      activeWorkout: null,
      startWorkout: (dayOfWeek, splitTitle, initialExercises) => set({
        activeWorkout: {
          isActive: true,
          dayOfWeek,
          splitTitle,
          startTime: Date.now(),
          elapsedSeconds: 0,
          exercises: initialExercises,
          currentExerciseIndex: 0
        }
      }),
      updateActiveWorkout: (updates) => set((state) => ({
        activeWorkout: state.activeWorkout ? { ...state.activeWorkout, ...updates } : null
      })),
      updateSetLog: (exerciseLogId, setId, updates) => set((state) => {
        if (!state.activeWorkout) return state;
        const updatedExercises = state.activeWorkout.exercises.map((ex) => {
          if (ex.id !== exerciseLogId) return ex;
          const updatedSets = ex.sets.map((s) => s.id === setId ? { ...s, ...updates } : s);
          return { ...ex, sets: updatedSets };
        });
        return {
          activeWorkout: { ...state.activeWorkout, exercises: updatedExercises }
        };
      }),
      addSetToExercise: (exerciseLogId) => set((state) => {
        if (!state.activeWorkout) return state;
        const updatedExercises = state.activeWorkout.exercises.map((ex) => {
          if (ex.id !== exerciseLogId) return ex;
          const lastSet = ex.sets[ex.sets.length - 1];
          const newSet: WorkoutSetLog = {
            id: `set-${Date.now()}-${Math.random()}`,
            setNumber: ex.sets.length + 1,
            type: 'N',
            weight: lastSet ? lastSet.weight : 50,
            reps: lastSet ? lastSet.reps : 10,
            completed: false
          };
          return { ...ex, sets: [...ex.sets, newSet] };
        });
        return {
          activeWorkout: { ...state.activeWorkout, exercises: updatedExercises }
        };
      }),
      removeSetFromExercise: (exerciseLogId, setId) => set((state) => {
        if (!state.activeWorkout) return state;
        const updatedExercises = state.activeWorkout.exercises.map((ex) => {
          if (ex.id !== exerciseLogId) return ex;
          const filteredSets = ex.sets.filter((s) => s.id !== setId).map((s, idx) => ({ ...s, setNumber: idx + 1 }));
          return { ...ex, sets: filteredSets };
        });
        return {
          activeWorkout: { ...state.activeWorkout, exercises: updatedExercises }
        };
      }),
      finishActiveWorkout: () => {
        const state = get();
        if (!state.activeWorkout) return null;
        const now = Date.now();
        const durationSec = Math.floor((now - state.activeWorkout.startTime) / 1000);
        
        let totalVol = 0;
        let completedSets = 0;
        state.activeWorkout.exercises.forEach((ex) => {
          ex.sets.forEach((s) => {
            if (s.completed) {
              totalVol += (s.weight * s.reps);
              completedSets++;
            }
          });
        });

        const newSession: WorkoutSession = {
          id: `ws-${Date.now()}`,
          userId: state.profile.id,
          date: new Date().toISOString().split('T')[0],
          dayOfWeek: state.activeWorkout.dayOfWeek,
          splitTitle: state.activeWorkout.splitTitle,
          startTime: state.activeWorkout.startTime,
          endTime: now,
          durationSeconds: durationSec > 0 ? durationSec : 60,
          totalVolume: totalVol,
          completedSetsCount: completedSets,
          exercises: state.activeWorkout.exercises,
          isCompleted: true
        };

        set({
          workoutSessions: [newSession, ...state.workoutSessions],
          activeWorkout: null
        });

        return newSession;
      },
      cancelActiveWorkout: () => set({ activeWorkout: null }),

      activeCardio: null,
      startCardio: (modality) => set({
        activeCardio: {
          isActive: true,
          modality,
          startTime: Date.now(),
          elapsedSeconds: 0,
          distanceKm: 0,
          speedKmh: 5.0,
          inclinePct: 3.0,
          heartRateAvg: 125
        }
      }),
      updateActiveCardio: (updates) => set((state) => ({
        activeCardio: state.activeCardio ? { ...state.activeCardio, ...updates } : null
      })),
      finishActiveCardio: () => {
        const state = get();
        if (!state.activeCardio) return null;
        const durationMin = state.activeCardio.elapsedSeconds / 60;
        const calPerMin = state.profile.startingWeightKg * 0.12;
        const estCalories = Math.round(durationMin * calPerMin);

        const newSession: CardioSession = {
          id: `cardio-${Date.now()}`,
          userId: state.profile.id,
          date: new Date().toISOString().split('T')[0],
          modality: state.activeCardio.modality,
          durationSeconds: state.activeCardio.elapsedSeconds || 60,
          distanceKm: Number(state.activeCardio.distanceKm.toFixed(2)),
          speedKmh: state.activeCardio.speedKmh,
          inclinePct: state.activeCardio.inclinePct,
          heartRateAvg: state.activeCardio.heartRateAvg,
          estimatedCalories: estCalories > 0 ? estCalories : 150
        };

        set({
          cardioSessions: [newSession, ...state.cardioSessions],
          activeCardio: null
        });

        return newSession;
      },
      cancelActiveCardio: () => set({ activeCardio: null }),
      logManualCardio: (sessionData) => {
        const state = get();
        const newSession: CardioSession = {
          id: `cardio-${Date.now()}`,
          userId: state.profile.id,
          ...sessionData
        };
        set({ cardioSessions: [newSession, ...state.cardioSessions] });
      },

      restTimer: {
        isActive: false,
        secondsRemaining: 0,
        totalSeconds: 0
      },
      startRestTimer: (seconds, exerciseName) => set({
        restTimer: {
          isActive: true,
          secondsRemaining: seconds,
          totalSeconds: seconds,
          exerciseName
        }
      }),
      stopRestTimer: () => set({
        restTimer: { isActive: false, secondsRemaining: 0, totalSeconds: 0 }
      }),
      tickRestTimer: () => set((state) => {
        if (!state.restTimer.isActive) return state;
        if (state.restTimer.secondsRemaining <= 1) {
          return { restTimer: { isActive: false, secondsRemaining: 0, totalSeconds: 0 } };
        }
        return {
          restTimer: { ...state.restTimer, secondsRemaining: state.restTimer.secondsRemaining - 1 }
        };
      }),
      adjustRestTimer: (delta) => set((state) => {
        if (!state.restTimer.isActive) return state;
        const newSec = Math.max(0, state.restTimer.secondsRemaining + delta);
        return {
          restTimer: { ...state.restTimer, secondsRemaining: newSec }
        };
      }),

      logBodyMetric: (metricData) => set((state) => {
        const today = new Date().toISOString().split('T')[0];
        const existingIdx = state.bodyMetrics.findIndex((m) => m.date === today);
        let updatedMetrics = [...state.bodyMetrics];
        if (existingIdx >= 0) {
          updatedMetrics[existingIdx] = { ...updatedMetrics[existingIdx], ...metricData };
        } else {
          updatedMetrics.push({ id: `bm-${Date.now()}`, ...metricData, date: today });
        }
        return { bodyMetrics: updatedMetrics };
      }),
      addHydration: (amountMl) => set((state) => {
        const today = new Date().toISOString().split('T')[0];
        const existing = state.dailyHabits[today] || { date: today, waterMl: 2200, proteinG: 140, sleepHours: 7.5 };
        return {
          dailyHabits: {
            ...state.dailyHabits,
            [today]: { ...existing, waterMl: existing.waterMl + amountMl }
          }
        };
      }),

      toggleFavorite: (exerciseId) => set((state) => {
        const favs = state.favorites;
        const exists = favs.includes(exerciseId);
        return {
          favorites: exists ? favs.filter((id) => id !== exerciseId) : [...favs, exerciseId]
        };
      }),

      resetAllData: () => set({
        workoutSessions: INITIAL_WORKOUT_SESSIONS,
        cardioSessions: INITIAL_CARDIO_SESSIONS,
        bodyMetrics: INITIAL_BODY_METRICS,
        bodyWeightLogs: INITIAL_BODY_WEIGHT_LOGS,
        activeWorkout: null,
        activeCardio: null
      })
    }),
    {
      name: 'forma-storage-v2'
    }
  )
);
