import React, { useState } from 'react';
import { SetType } from '../types/forma';
import { useFormaStore } from '../store/formaStore';
import {
  Flame,
  Droplet,
  Activity,
  Play,
  Scale,
  Edit3,
  ShieldCheck,
  HelpCircle,
  Palette
} from 'lucide-react';
import { ExerciseGifCard } from './ExerciseGifCard';
import { MuscleMap } from './MuscleMap';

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
    exercises,
    isDeloadWeek,
    streakShieldDates,
    toggleStreakShield,
    themePreset
  } = useFormaStore();

  const todayStr = new Date().toISOString().split('T')[0];
  const todayWeightLog = bodyWeightLogs.find((l) => l.date === todayStr);
  const latestWeight = todayWeightLog
    ? todayWeightLog.weightKg
    : bodyWeightLogs[bodyWeightLogs.length - 1]?.weightKg || profile.startingWeightKg;

  const [weightInput, setWeightInput] = useState(latestWeight);
  const [isEditingWeight, setIsEditingWeight] = useState(!todayWeightLog);

  const todayHabit = dailyHabits[todayStr] || {
    date: todayStr,
    waterMl: 0,
    proteinG: 0,
    sleepHours: 0
  };

  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' }) as any;
  const todayWorkoutDay = workoutDays.find((d) => d.dayOfWeek === todayName) || workoutDays[1];
  const isTodayShielded = streakShieldDates.includes(todayStr);

  // Dynamically compute Primary & Secondary muscles for today's workout
  const primarySet = new Set<string>();
  const secondarySet = new Set<string>();
  todayWorkoutDay.exercises.forEach((item) => {
    const meta = exercises.find((e) => e.id === item.exerciseId);
    if (meta) {
      primarySet.add(meta.muscleGroup);
      (meta.secondaryMuscles || []).forEach((s) => secondarySet.add(s));
    }
  });
  const primaryMusclesToday =
    primarySet.size > 0 ? Array.from(primarySet) : ['Chest', 'Triceps'];
  const secondaryMusclesToday = Array.from(secondarySet).filter((s) => !primarySet.has(s));

  const todayCardioSessions = cardioSessions.filter((c) => c.date === todayStr);
  const todayCardioMin = Math.round(
    todayCardioSessions.reduce((acc, c) => acc + c.durationSeconds, 0) / 60
  );
  const cardioPct = Math.min(
    100,
    Math.round((todayCardioMin / profile.dailyCardioTargetMinutes) * 100)
  );

  // Authentic metrics: 0 when data is wiped clean
  const lifetimeTonnage = workoutSessions.reduce((acc, s) => acc + s.totalVolume, 0);
  const activeStreakDays = workoutSessions.length + streakShieldDates.length;

  // Compute top bench press from logged sessions if any
  let topBenchWeight = 0;
  workoutSessions.forEach((s) => {
    s.exercises.forEach((ex) => {
      if (ex.exerciseId === 'barbell-bench-press') {
        ex.sets.forEach((st) => {
          if (st.completed && st.weight > topBenchWeight) {
            topBenchWeight = st.weight;
          }
        });
      }
    });
  });
  const relativeBench =
    topBenchWeight > 0 ? Number((topBenchWeight / (latestWeight || 78)).toFixed(2)) : 0;

  const handleSaveWeight = () => {
    logBodyWeight(Number(weightInput), todayStr);
    setIsEditingWeight(false);
  };

  const handleStartTodayWorkout = () => {
    if (todayWorkoutDay.isRestDay) {
      setActiveTab('workout');
      return;
    }
    const baseWeight = isDeloadWeek ? 55 : 70;
    const exerciseLogs = todayWorkoutDay.exercises.map((item, idx) => {
      const exMeta = exercises.find((e) => e.id === item.exerciseId);
      const setLen = isDeloadWeek ? Math.max(2, item.sets - 1) : item.sets;
      return {
        id: `el-${Date.now()}-${idx}`,
        exerciseId: item.exerciseId,
        exerciseName: exMeta ? exMeta.name : 'Exercise',
        muscleGroup: exMeta ? exMeta.muscleGroup : 'Chest',
        skipped: false,
        sets: Array.from({ length: setLen }).map((_, sIdx) => ({
          id: `set-${Date.now()}-${idx}-${sIdx}`,
          setNumber: sIdx + 1,
          type: (sIdx === 0 ? 'W' : 'N') as SetType,
          weight: baseWeight,
          reps: 10,
          completed: false,
          previousWeight: 67.5,
          previousReps: 10
        }))
      };
    });
    startWorkout(todayWorkoutDay.dayOfWeek, todayWorkoutDay.splitTitle, exerciseLogs);
    setActiveTab('workout');
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto px-4 sm:px-6 pt-5">
      {/* Hero Greeting & Streak Shield Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 glass-card p-6 sm:p-8 relative overflow-hidden">
        <div className="flex items-center gap-4 sm:gap-5 relative z-10">
          <img
            src={profile.avatarUrl}
            alt={profile.displayName}
            referrerPolicy="no-referrer"
            className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl object-cover border border-white/20 shadow-xl shrink-0"
          />
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 flex-wrap">
              <span className="font-bold text-[#C6FF00]">
                VIJTRY — Own the rep. Claim the victory.
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-white font-semibold">
                <Flame className="w-3.5 h-3.5 text-[#C6FF00]" />
                {activeStreakDays} Day Protected Streak
              </span>
              {isDeloadWeek && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#00E5FF] font-bold">Deload Week Active</span>
                </>
              )}
              {isTodayShielded && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#FFB800] font-bold">Streak Shield Active Today</span>
                </>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Welcome back, {profile.displayName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Goal: <strong className="text-white">{profile.primaryGoal}</strong> · Relative Bench:{' '}
              <strong className="text-[#C6FF00] tabular-nums">
                {relativeBench > 0 ? `${relativeBench}× BW` : 'No sets yet'}
              </strong>{' '}
              · Logged Volume:{' '}
              <strong className="text-[#00E5FF] tabular-nums">
                {lifetimeTonnage.toLocaleString()} kg
              </strong>
            </p>
          </div>
        </div>

        {/* Quick Actions: Streak Shield, Theme Studio, How to Use, Start Cardio */}
        <div className="flex flex-wrap items-center gap-2.5 relative z-10">
          <button
            type="button"
            onClick={() => toggleStreakShield(todayStr)}
            className={`min-h-[44px] px-4 py-2.5 rounded-2xl text-xs font-bold border flex items-center gap-2 transition ${
              isTodayShielded
                ? 'bg-[#FFB800]/20 border-[#FFB800] text-[#FFB800]'
                : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
            }`}
            title="Protect your training streak when sick or traveling"
          >
            <ShieldCheck className="w-4 h-4" />
            {isTodayShielded ? 'Streak Shield: ON' : 'Streak Shield'}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className="min-h-[44px] px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition"
          >
            <Palette className="w-4 h-4 text-[#C6FF00]" />
            Theme: {themePreset}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('guide')}
            className="min-h-[44px] px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition"
          >
            <HelpCircle className="w-4 h-4 text-[#C6FF00]" />
            How to Use
          </button>

          <button
            type="button"
            onClick={() => {
              startCardio('Treadmill Walking');
              setActiveTab('workout');
            }}
            className="min-h-[44px] flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition"
          >
            <Activity className="w-4 h-4 text-[#00E5FF]" />
            Start Cardio
          </button>
        </div>
      </div>

      {/* Hero Today's Session Card with Realistic Human MuscleMap & Live Looping GIFs */}
      <div className="glass-card p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-bold text-[#C6FF00] tracking-wide">
              Today&apos;s Scheduled Session · {todayName}
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              {todayWorkoutDay.splitTitle}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {todayWorkoutDay.description}
            </p>

            {!todayWorkoutDay.isRestDay && (
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {todayWorkoutDay.exercises.slice(0, 4).map((exItem, idx) => {
                  const meta = exercises.find((e) => e.id === exItem.exerciseId);
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/5 border border-white/10"
                    >
                      <ExerciseGifCard
                        exerciseId={exItem.exerciseId}
                        customMediaUrl={meta?.localGif}
                        size="xs"
                        className="w-12 h-12 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">
                          {meta ? meta.name : 'Exercise'}
                        </p>
                        <p className="text-[11px] text-slate-400 font-mono tabular-nums">
                          {exItem.sets} sets × {exItem.repRange} · {meta?.muscleGroup}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Realistic Human Muscle Map & Primary Start Button */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5">
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
              <MuscleMap
                primaryMuscle={primaryMusclesToday}
                secondaryMuscles={secondaryMusclesToday}
                size="md"
              />
            </div>
            <button
              type="button"
              onClick={handleStartTodayWorkout}
              className="w-full sm:w-auto min-h-[52px] flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#C6FF00] text-black font-extrabold text-sm shadow-xl hover:opacity-95 active:scale-[0.99] transition"
            >
              <Play className="w-4 h-4 fill-current" />
              {todayWorkoutDay.isRestDay ? 'View Recovery Protocol' : 'Start Workout Session'}
            </button>
          </div>
        </div>
      </div>

      {/* Daily Body Weight, Hydration/Protein & 30-Min Cardio Pillar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Daily Body Weight Card */}
        <div className="glass-card p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400">Daily Body Weight</span>
            <Scale className="w-4 h-4 text-[#C6FF00]" />
          </div>

          <div className="my-4 flex items-center justify-between gap-2">
            <div>
              {isEditingWeight ? (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    value={weightInput}
                    onChange={(e) => setWeightInput(Number(e.target.value))}
                    className="w-24 min-h-[44px] bg-white/10 border border-white/15 rounded-xl px-3 py-1.5 text-lg font-mono text-white"
                  />
                  <button
                    type="button"
                    onClick={handleSaveWeight}
                    className="min-h-[44px] px-3.5 py-1.5 rounded-xl bg-[#C6FF00] text-black font-bold text-xs"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <p className="text-3xl font-extrabold text-white tabular-nums">
                    {latestWeight}{' '}
                    <span className="text-sm font-normal text-slate-400">kg</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsEditingWeight(true)}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-400 hover:text-white"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              )}
              <p className="text-xs text-slate-400 mt-1">
                {bodyWeightLogs.length > 0
                  ? `${bodyWeightLogs.length} weigh-in entries logged`
                  : 'Tap Save or -/+ to log today’s weight'}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const newW = Number((weightInput - 0.1).toFixed(1));
                  setWeightInput(newW);
                  logBodyWeight(newW, todayStr);
                }}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white font-bold hover:bg-white/10 transition"
              >
                -
              </button>
              <button
                type="button"
                onClick={() => {
                  const newW = Number((weightInput + 0.1).toFixed(1));
                  setWeightInput(newW);
                  logBodyWeight(newW, todayStr);
                }}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white font-bold hover:bg-white/10 transition"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Hydration & Protein Card */}
        <div className="glass-card p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400">Hydration &amp; Protein</span>
            <Droplet className="w-4 h-4 text-[#00E5FF]" />
          </div>

          <div className="my-3 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-white tabular-nums">
                  {todayHabit.waterMl} ml
                </p>
                <p className="text-[11px] text-slate-400">Target: 3,000 ml</p>
              </div>
              <button
                type="button"
                onClick={() => logHabit(todayStr, { waterMl: todayHabit.waterMl + 250 })}
                className="min-h-[44px] px-3.5 py-1.5 rounded-xl bg-[#00E5FF]/20 hover:bg-[#00E5FF]/30 border border-[#00E5FF]/30 text-xs font-bold text-[#00E5FF] transition"
              >
                +250 ml
              </button>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <div>
                <p className="text-sm font-bold text-white tabular-nums">
                  {todayHabit.proteinG} g protein
                </p>
                <p className="text-[11px] text-slate-400">Target: 160 g</p>
              </div>
              <button
                type="button"
                onClick={() => logHabit(todayStr, { proteinG: todayHabit.proteinG + 25 })}
                className="min-h-[44px] px-3.5 py-1.5 rounded-xl bg-[#C6FF00]/20 hover:bg-[#C6FF00]/30 border border-[#C6FF00]/30 text-xs font-bold text-[#C6FF00] transition"
              >
                +25 g
              </button>
            </div>
          </div>
        </div>

        {/* Daily Cardio Pillar Card */}
        <div className="glass-card p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400">Daily Cardio Pillar</span>
            <Activity className="w-4 h-4 text-[#00E5FF]" />
          </div>

          <div className="my-2 flex items-center justify-between">
            <div>
              <p className="text-3xl font-extrabold text-white tabular-nums">
                {todayCardioMin}{' '}
                <span className="text-sm font-normal text-slate-400">
                  / {profile.dailyCardioTargetMinutes} min
                </span>
              </p>
              <p className="text-xs text-[#00E5FF] mt-1">30-Min Daily Conditioning</p>
            </div>

            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-white/10"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-[#00E5FF] transition-all duration-1000"
                  strokeDasharray={`${cardioPct}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-[11px] font-bold text-white tabular-nums">
                {cardioPct}%
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              startCardio('Treadmill Walking');
              setActiveTab('workout');
            }}
            className="w-full min-h-[44px] py-2 rounded-xl bg-[#00E5FF]/20 hover:bg-[#00E5FF]/30 border border-[#00E5FF]/30 text-xs font-bold text-[#00E5FF] transition text-center"
          >
            Start Cardio Session
          </button>
        </div>
      </div>
    </div>
  );
};
