import React, { useState } from 'react';
import { SetType } from '../types/forma';
import { useFormaStore } from '../store/formaStore';
import { 
  Dumbbell, 
  Flame, 
  Droplet, 
  Calendar, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  Activity, 
  Heart,
  Plus,
  Play,
  Scale,
  Moon,
  Zap,
  Edit3,
  Check
} from 'lucide-react';
import { ExerciseDemoPlayer } from './ExerciseDemoPlayer';

export const Dashboard: React.FC = () => {
  const { 
    profile, 
    workoutDays, 
    workoutSessions, 
    cardioSessions, 
    bodyWeightLogs,
    dailyHabits,
    setActiveTab, 
    startWorkout, 
    startCardio,
    logBodyWeight,
    logHabit,
    exercises 
  } = useFormaStore();

  const todayStr = new Date().toISOString().split('T')[0];
  const todayWeightLog = bodyWeightLogs.find((l) => l.date === todayStr);
  const latestWeight = todayWeightLog ? todayWeightLog.weightKg : (bodyWeightLogs[bodyWeightLogs.length - 1]?.weightKg || profile.startingWeightKg);

  const [weightInput, setWeightInput] = useState(latestWeight);
  const [isEditingWeight, setIsEditingWeight] = useState(!todayWeightLog);

  const todayHabit = dailyHabits[todayStr] || { date: todayStr, waterMl: 2250, proteinG: 130, sleepHours: 7.5 };

  // Determine today's day of week
  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' }) as any;
  const todayWorkoutDay = workoutDays.find((d) => d.dayOfWeek === todayName) || workoutDays[1];

  // Today's cardio minutes
  const todayCardioSessions = cardioSessions.filter((c) => c.date === todayStr);
  const todayCardioMin = Math.round(todayCardioSessions.reduce((acc, c) => acc + c.durationSeconds, 0) / 60);
  const cardioPct = Math.min(100, Math.round((todayCardioMin / profile.dailyCardioTargetMinutes) * 100));

  const handleSaveWeight = () => {
    logBodyWeight(Number(weightInput), todayStr);
    setIsEditingWeight(false);
  };

  const handleStartTodayWorkout = () => {
    if (todayWorkoutDay.isRestDay) {
      setActiveTab('workout');
      return;
    }
    const exerciseLogs = todayWorkoutDay.exercises.map((item, idx) => {
      const exMeta = exercises.find((e) => e.id === item.exerciseId);
      return {
        id: `el-${Date.now()}-${idx}`,
        exerciseId: item.exerciseId,
        exerciseName: exMeta ? exMeta.name : 'Exercise',
        muscleGroup: exMeta ? exMeta.muscleGroup : 'Chest',
        skipped: false,
        sets: Array.from({ length: item.sets }).map((_, sIdx) => ({
          id: `set-${Date.now()}-${idx}-${sIdx}`,
          setNumber: sIdx + 1,
          type: (sIdx === 0 ? 'W' : 'N') as SetType,
          weight: 60,
          reps: 10,
          completed: false
        }))
      };
    });
    startWorkout(todayWorkoutDay.dayOfWeek, todayWorkoutDay.splitTitle, exerciseLogs);
    setActiveTab('workout');
  };

  return (
    <div className="space-y-8 pb-24 max-w-7xl mx-auto px-4 sm:px-6 pt-6">
      {/* Hero Greeting & Profile Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-700/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-700/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="flex items-center gap-5 relative z-10">
          <img 
            src={profile.avatarUrl} 
            alt={profile.displayName} 
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-white/20 shadow-xl"
          />
          <div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-rose-400">Athletic OS Active</span>
              <span className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300 text-xs font-semibold">
                <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                5 Day Streak
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Welcome back, {profile.displayName}
            </h1>
            <p className="text-sm text-slate-400 mt-0.5">
              Goal: <strong className="text-rose-200">{profile.primaryGoal}</strong> · Level: <strong className="text-rose-200">{profile.fitnessLevel}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10">
          <button
            onClick={() => {
              startCardio('Treadmill Walking');
              setActiveTab('workout');
            }}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-semibold text-white transition shadow-lg"
          >
            <Activity className="w-4 h-4 text-blue-400" />
            Start Cardio
          </button>
        </div>
      </div>

      {/* Daily Habits & Weight Quick Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Daily Weight Quick Widget */}
        <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Daily Body Weight</span>
            <Scale className="w-4 h-4 text-rose-400" />
          </div>

          <div className="my-4 flex items-center justify-between">
            <div>
              {isEditingWeight ? (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    value={weightInput}
                    onChange={(e) => setWeightInput(Number(e.target.value))}
                    className="w-24 bg-white/10 border border-white/15 rounded-xl px-3 py-1.5 text-lg font-mono text-white"
                  />
                  <button
                    onClick={handleSaveWeight}
                    className="px-3 py-1.5 rounded-xl bg-rose-800 text-white font-bold text-xs"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <p className="text-3xl font-black text-white tabular-nums">{latestWeight} <span className="text-sm font-normal text-slate-400">kg</span></p>
                  <button onClick={() => setIsEditingWeight(true)} className="text-slate-400 hover:text-white p-1">
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              )}
              <p className="text-xs text-emerald-400 mt-1">-0.3 kg vs 7-day avg</p>
            </div>

            {/* Stepper buttons for gym floor convenience */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  const newW = Number((weightInput - 0.1).toFixed(1));
                  setWeightInput(newW);
                  logBodyWeight(newW, todayStr);
                }}
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white font-bold hover:bg-white/10 transition"
              >
                -
              </button>
              <button
                onClick={() => {
                  const newW = Number((weightInput + 0.1).toFixed(1));
                  setWeightInput(newW);
                  logBodyWeight(newW, todayStr);
                }}
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white font-bold hover:bg-white/10 transition"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Minimal Habits: Water & Protein */}
        <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Hydration & Protein</span>
            <Droplet className="w-4 h-4 text-cyan-400" />
          </div>

          <div className="my-3 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-white tabular-nums">{todayHabit.waterMl} ml</p>
                <p className="text-[11px] text-slate-400">Target: 3,000 ml</p>
              </div>
              <button
                onClick={() => logHabit(todayStr, { waterMl: todayHabit.waterMl + 250 })}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/30 text-xs font-bold text-cyan-300 transition"
              >
                +250ml
              </button>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <div>
                <p className="text-sm font-bold text-white tabular-nums">{todayHabit.proteinG} g protein</p>
                <p className="text-[11px] text-slate-400">Target: 160g</p>
              </div>
              <button
                onClick={() => logHabit(todayStr, { proteinG: todayHabit.proteinG + 25 })}
                className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/30 text-xs font-bold text-rose-300 transition"
              >
                +25g
              </button>
            </div>
          </div>
        </div>

        {/* Daily Cardio Ring Widget */}
        <div className="glass-card p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Daily Cardio Pillar</span>
            <Activity className="w-4 h-4 text-blue-400" />
          </div>

          <div className="my-2 flex items-center justify-between">
            <div>
              <p className="text-3xl font-black text-white tabular-nums">{todayCardioMin} <span className="text-sm font-normal text-slate-400">/ {profile.dailyCardioTargetMinutes} min</span></p>
              <p className="text-xs text-blue-400 mt-1">7 days / week habit</p>
            </div>

            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path className="text-white/10" strokeWidth="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="text-blue-500 transition-all duration-1000" strokeDasharray={`${cardioPct}, 100`} strokeWidth="3.5" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <span className="absolute text-[11px] font-bold text-white tabular-nums">{cardioPct}%</span>
            </div>
          </div>

          <button
            onClick={() => {
              startCardio('Treadmill Walking');
              setActiveTab('workout');
            }}
            className="w-full py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-xs font-semibold text-blue-300 transition text-center"
          >
            Start Cardio Session
          </button>
        </div>
      </div>

      {/* Hero Action Card (Today's Workout with visual demo thumbnails) */}
      <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
          <div className="max-w-2xl">
            <span className="px-3 py-1 rounded-full bg-rose-900/60 border border-rose-500/30 text-rose-300 text-xs font-bold">
              TODAY'S SESSION · {todayName.toUpperCase()}
            </span>

            <h2 className="text-3xl sm:text-4xl font-black text-white mt-4">
              {todayWorkoutDay.splitTitle}
            </h2>
            <p className="text-slate-300 mt-2 text-sm leading-relaxed">
              {todayWorkoutDay.description}
            </p>

            {!todayWorkoutDay.isRestDay && (
              <div className="mt-6 flex flex-wrap gap-3">
                {todayWorkoutDay.exercises.slice(0, 4).map((exItem, idx) => {
                  const meta = exercises.find((e) => e.id === exItem.exerciseId);
                  return (
                    <div key={idx} className="flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-white/5 border border-white/10">
                      <ExerciseDemoPlayer exerciseId={exItem.exerciseId} size="sm" className="w-10 h-10 rounded-lg shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-white line-clamp-1">{meta ? meta.name : 'Exercise'}</p>
                        <p className="text-[10px] text-slate-400">{exItem.repRange}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="shrink-0">
            <button
              onClick={handleStartTodayWorkout}
              className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-700 to-rose-900 text-white font-bold text-sm shadow-xl shadow-rose-950/60 hover:from-rose-600 hover:to-rose-800 transition"
            >
              <Play className="w-4 h-4 fill-white" />
              {todayWorkoutDay.isRestDay ? 'View Recovery Protocol' : 'Start Workout Session'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
