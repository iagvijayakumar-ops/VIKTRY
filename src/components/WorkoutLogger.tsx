import React, { useState, useEffect, useRef } from 'react';
import { SetType, CardioModality, MuscleGroup } from '../types/forma';
import { useFormaStore } from '../store/formaStore';
import { 
  Dumbbell, 
  Play, 
  Check, 
  Plus, 
  Trash2, 
  Calculator, 
  Award, 
  Activity, 
  Sparkles,
  Share2,
  Lock,
  Pin,
  TrendingUp,
  Download,
  ChevronDown,
  ChevronUp,
  Link2,
  ShieldAlert,
  ArrowLeftRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ExerciseGifCard } from './ExerciseGifCard';
import { MuscleMap } from './MuscleMap';
import { toPng } from 'html-to-image';

const MOTIVATIONAL_QUOTES = [
  "Clean work. Breathe, reset, own the next set.",
  "Volume up over last week — keep pushing!",
  "Final sets separate champions from contenders.",
  "Steel sharpens steel. Zero hesitation.",
  "Unstoppable momentum. Lock in."
];

export const WorkoutLogger: React.FC = () => {
  const { 
    activeWorkout, 
    activeCardio, 
    workoutDays, 
    exercises, 
    startWorkout, 
    updateActiveWorkout, 
    updateSetLog, 
    addSetToExercise, 
    removeSetFromExercise, 
    toggleSupersetOnExercise,
    finishActiveWorkout, 
    cancelActiveWorkout,
    startCardio,
    updateActiveCardio,
    finishActiveCardio,
    cancelActiveCardio,
    startRestTimer,
    exerciseSetupPins,
    saveSetupPin,
    workoutSessions,
    isDeloadWeek,
    toggleDeloadWeek,
    swapWorkoutDays,
    saveSessionFeedback
  } = useFormaStore();

  const [activeMode, setActiveMode] = useState<'lift' | 'cardio'>('lift');
  const [expandedDay, setExpandedDay] = useState<string | null>('Tuesday');
  const [swapSourceDay, setSwapSourceDay] = useState<string | null>(null);
  const [liftElapsed, setLiftElapsed] = useState(0);
  const [showPlateCalc, setShowPlateCalc] = useState(false);
  const [plateTargetWeight, setPlateTargetWeight] = useState(100);
  const [completedSummary, setCompletedSummary] = useState<any>(null);
  const [pumpRating, setPumpRating] = useState<'Low' | 'Good' | 'Insane'>('Good');
  const [jointComfort, setJointComfort] = useState<'Great' | 'Tight' | 'Pain'>('Great');
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const [demoModalExerciseId, setDemoModalExerciseId] = useState<string | null>(null);
  const [setupPinInput, setSetupPinInput] = useState('');
  const [editingSetupPinId, setEditingSetupPinId] = useState<string | null>(null);
  const [prToast, setPrToast] = useState<string | null>(null);
  const [supersetToast, setSupersetToast] = useState<string | null>(null);

  const summaryCardRef = useRef<HTMLDivElement>(null);
  const flexCardRef = useRef<HTMLDivElement>(null);
  const [showFlexCardModal, setShowFlexCardModal] = useState(false);

  // Screen Wake Lock API
  useEffect(() => {
    let wakeLock: any = null;
    const requestWakeLock = async () => {
      if ('wakeLock' in navigator && (activeWorkout || activeCardio)) {
        try {
          wakeLock = await (navigator as any).wakeLock.request('screen');
          setWakeLockActive(true);
        } catch {
          // ignore in unsupported frames
        }
      }
    };
    requestWakeLock();
    return () => {
      if (wakeLock) {
        wakeLock.release().catch(() => {});
        setWakeLockActive(false);
      }
    };
  }, [activeWorkout, activeCardio]);

  // Lift session elapsed timer
  useEffect(() => {
    if (!activeWorkout) return;
    const interval = setInterval(() => {
      setLiftElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [activeWorkout]);

  // Helper to compute Primary & Secondary muscles dynamically from a workout day's exercises
  const getDayMuscles = (dayExercises: { exerciseId: string }[]) => {
    const primarySet = new Set<string>();
    const secondarySet = new Set<string>();
    dayExercises.forEach((item) => {
      const meta = exercises.find((e) => e.id === item.exerciseId);
      if (meta) {
        primarySet.add(meta.muscleGroup);
        (meta.secondaryMuscles || []).forEach((s) => secondarySet.add(s));
      }
    });
    return {
      primaries: Array.from(primarySet),
      secondaries: Array.from(secondarySet).filter((s) => !primarySet.has(s))
    };
  };

  const handleLaunchLift = (dayOfWeek: string) => {
    const dayData = workoutDays.find((d) => d.dayOfWeek === dayOfWeek);
    if (!dayData) return;

    const baseWeight = isDeloadWeek ? 55 : 70; // -20% target weight in Deload Mode
    const exerciseLogs = dayData.exercises.map((item, idx) => {
      const meta = exercises.find((e) => e.id === item.exerciseId);
      const targetSetCount = isDeloadWeek ? Math.max(2, item.sets - 1) : item.sets;
      return {
        id: `el-${Date.now()}-${idx}`,
        exerciseId: item.exerciseId,
        exerciseName: meta ? meta.name : 'Exercise',
        muscleGroup: meta ? meta.muscleGroup : ('Chest' as MuscleGroup),
        skipped: false,
        sets: Array.from({ length: targetSetCount }).map((_, sIdx) => ({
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
    startWorkout(dayOfWeek, dayData.splitTitle, exerciseLogs);
    setLiftElapsed(0);
  };

  const handleFinishLift = () => {
    const session = finishActiveWorkout({ pumpRating, jointComfort });
    if (session) {
      if ('vibrate' in navigator) navigator.vibrate([50, 100, 50]);
      confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
      setCompletedSummary(session);
    }
  };

  const handleExportFlexCard = async () => {
    if (flexCardRef.current) {
      try {
        const dataUrl = await toPng(flexCardRef.current, { cacheBust: true });
        const link = document.createElement('a');
        link.download = `forma-flex-story-${new Date().toISOString().split('T')[0]}.png`;
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error('Failed to export flex card', err);
      }
    }
  };

  const handleAddWarmupSets = (exerciseLogId: string) => {
    if (!activeWorkout) return;
    const updated = activeWorkout.exercises.map((ex) => {
      if (ex.id !== exerciseLogId) return ex;
      const workingWeight = ex.sets[0]?.weight || 80;
      const warmup1 = { id: `su-1-${Date.now()}`, setNumber: 1, type: 'W' as SetType, weight: Math.round(workingWeight * 0.5), reps: 8, completed: false };
      const warmup2 = { id: `su-2-${Date.now()}`, setNumber: 2, type: 'W' as SetType, weight: Math.round(workingWeight * 0.75), reps: 4, completed: false };
      return {
        ...ex,
        sets: [warmup1, warmup2, ...ex.sets.map((s, idx) => ({ ...s, setNumber: idx + 3 }))]
      };
    });
    updateActiveWorkout({ exercises: updated });
  };

  const handleFillLastSession = (exerciseLogId: string, exerciseId: string) => {
    if (!activeWorkout) return;
    const lastSession = workoutSessions.find((s) => s.exercises.some((e) => e.exerciseId === exerciseId));
    if (!lastSession) return;
    const lastExLog = lastSession.exercises.find((e) => e.exerciseId === exerciseId);
    if (!lastExLog) return;

    const updated = activeWorkout.exercises.map((ex) => {
      if (ex.id !== exerciseLogId) return ex;
      const filledSets = ex.sets.map((set, sIdx) => {
        const prevSet = lastExLog.sets[sIdx];
        if (prevSet) return { ...set, weight: prevSet.weight, reps: prevSet.reps };
        return set;
      });
      return { ...ex, sets: filledSets };
    });
    updateActiveWorkout({ exercises: updated });
  };

  // Superset Auto-Jump handler when checking off a set
  const handleToggleSetComplete = (exLogId: string, setId: string, setNumber: number, currentCompleted: boolean, weight: number, reps: number, exerciseName: string) => {
    const nextState = !currentCompleted;
    updateSetLog(exLogId, setId, { completed: nextState });

    if (nextState && activeWorkout) {
      if ('vibrate' in navigator) navigator.vibrate(25);

      const exIdx = activeWorkout.exercises.findIndex((e) => e.id === exLogId);
      const currentEx = activeWorkout.exercises[exIdx];

      // Check if part of a Superset
      if (currentEx?.supersetGroupId) {
        const groupExercises = activeWorkout.exercises.filter((e) => e.supersetGroupId === currentEx.supersetGroupId);
        const isFirstInSuperset = groupExercises[0]?.id === currentEx.id;
        const partnerEx = groupExercises.find((e) => e.id !== currentEx.id);

        if (isFirstInSuperset && partnerEx) {
          // Auto-jump to partner exercise without triggering main rest timer yet!
          const partnerEl = document.getElementById(`exercise-card-${partnerEx.id}`);
          if (partnerEl) {
            partnerEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          setSupersetToast(`Superset Auto-Jump → ${partnerEx.exerciseName} (Set #${setNumber})`);
          setTimeout(() => setSupersetToast(null), 3200);
        } else {
          // Completed second exercise in superset — trigger main Rest Timer!
          startRestTimer(90, `${currentEx.exerciseName} Superset`);
        }
      } else {
        startRestTimer(90, exerciseName);
      }

      if (weight >= 80) {
        setPrToast(`NEW PR UNLOCKED: ${weight} kg × ${reps} reps!`);
        setTimeout(() => setPrToast(null), 4000);
      }
    }
  };

  if (completedSummary) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 space-y-6">
        <div ref={summaryCardRef} className="glass-panel p-8 sm:p-10 rounded-3xl text-center space-y-6 relative overflow-hidden bg-[#090B10]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C6FF00]/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="w-16 h-16 bg-gradient-to-br from-[#C6FF00] to-[#99cc00] rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-[#C6FF00]/20 text-black">
            <Sparkles className="w-8 h-8 font-black" />
          </div>

          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#C6FF00]">FORMA Electric Command Center</span>
            <h2 className="text-3xl font-black text-white mt-2">{completedSummary.splitTitle}</h2>
            <p className="text-xs text-slate-400 mt-1">{completedSummary.date} · High Intensity Session</p>
          </div>

          <div className="grid grid-cols-3 gap-4 py-6 border-y border-white/10">
            <div className="p-4 rounded-2xl bg-white/5">
              <p className="text-xs text-slate-400">Duration</p>
              <p className="text-xl font-black text-white mt-1 tabular-nums">{Math.floor(completedSummary.durationSeconds / 60)}m</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5">
              <p className="text-xs text-slate-400">Completed Sets</p>
              <p className="text-xl font-black text-white mt-1 tabular-nums">{completedSummary.completedSetsCount}</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5">
              <p className="text-xs text-slate-400">Total Tonnage</p>
              <p className="text-xl font-black text-[#C6FF00] mt-1 tabular-nums">{completedSummary.totalVolume} kg</p>
            </div>
          </div>

          {/* RP Hypertrophy Style 2-Tap Post-Workout Muscle Check-In */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left space-y-4">
            <p className="text-xs font-black uppercase tracking-wider text-[#C6FF00]">
              Post-Workout Muscle Feedback (Included in AI Coach Export)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Muscle Pump</label>
                <div className="flex gap-1.5">
                  {(['Low', 'Good', 'Insane'] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => {
                        setPumpRating(p);
                        saveSessionFeedback(completedSummary.id, p, jointComfort);
                      }}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
                        pumpRating === p ? 'bg-[#C6FF00] text-black' : 'bg-white/5 text-slate-300'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Joint Comfort</label>
                <div className="flex gap-1.5">
                  {(['Great', 'Tight', 'Pain'] as const).map((j) => (
                    <button
                      key={j}
                      onClick={() => {
                        setJointComfort(j);
                        saveSessionFeedback(completedSummary.id, pumpRating, j);
                      }}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
                        jointComfort === j ? 'bg-[#00E5FF] text-black' : 'bg-white/5 text-slate-300'
                      }`}
                    >
                      {j}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-2">
            <button
              onClick={() => setShowFlexCardModal(true)}
              className="w-1/2 py-3.5 rounded-2xl bg-[#C6FF00] hover:bg-[#b0e000] text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#C6FF00]/20 transition"
            >
              <Share2 className="w-4 h-4" />
              Generate 9:16 Flex Card
            </button>
            <button
              onClick={() => setCompletedSummary(null)}
              className="w-1/2 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 font-bold text-xs text-white transition"
            >
              Return Home
            </button>
          </div>
        </div>

        {/* Viral 9:16 Flex Card Modal */}
        {showFlexCardModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
            <div className="w-full max-w-sm rounded-3xl glass-panel p-6 space-y-6 border border-[#C6FF00]/40 text-center relative">
              <div ref={flexCardRef} className="w-full aspect-[9/16] bg-gradient-to-b from-[#121622] to-[#090B10] rounded-2xl p-6 border border-[#C6FF00]/30 flex flex-col justify-between text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 w-60 h-60 bg-[#C6FF00]/15 rounded-full blur-[80px]" />
                
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#C6FF00]">FORMA ATHLETIC OS</span>
                  <h3 className="text-2xl font-black text-white mt-1">{completedSummary.splitTitle}</h3>
                  <p className="text-[11px] text-slate-400">{completedSummary.date} · Pump: {pumpRating}</p>
                </div>

                <div className="space-y-4 my-auto">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-[11px] text-slate-400">Total Lifted Volume</p>
                    <p className="text-3xl font-black text-[#C6FF00] tabular-nums mt-0.5">{completedSummary.totalVolume} kg</p>
                    <p className="text-[10px] text-slate-400 mt-1">Equivalent to ~2 adult African elephants!</p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-[11px] text-slate-400">Session Duration</p>
                    <p className="text-xl font-bold text-white mt-0.5">{Math.floor(completedSummary.durationSeconds / 60)} Minutes of Pure Intensity</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-[10px] font-bold text-slate-400">TRAINED WITH FORMA</span>
                  <span className="w-3 h-3 rounded-full bg-[#C6FF00]" />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleExportFlexCard}
                  className="w-full py-3 rounded-2xl bg-[#C6FF00] text-black font-black text-xs flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Story PNG
                </button>
                <button
                  onClick={() => setShowFlexCardModal(false)}
                  className="px-4 py-3 rounded-2xl bg-white/10 text-white text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  const demoExerciseMeta = demoModalExerciseId ? exercises.find((e) => e.id === demoModalExerciseId) : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      {/* PR Celebration Toast */}
      {prToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-2xl bg-[#FFB800] px-5 py-3 text-black font-black text-sm shadow-2xl animate-bounce">
          <Award className="w-5 h-5 fill-black" />
          {prToast}
        </div>
      )}

      {/* Superset Auto-Jump Toast */}
      {supersetToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-2xl bg-[#00E5FF] px-5 py-2.5 text-black font-black text-xs shadow-2xl">
          <Link2 className="w-4 h-4" />
          {supersetToast}
        </div>
      )}

      {/* Mode Switcher Tabs */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => setActiveMode('lift')}
          className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition shadow-lg ${
            activeMode === 'lift' ? 'bg-[#C6FF00] text-black shadow-[#C6FF00]/20 font-black' : 'glass-card text-slate-400 hover:text-white'
          }`}
        >
          <Dumbbell className="w-4 h-4" />
          Strength Plan & Logger
        </button>
        <button
          onClick={() => setActiveMode('cardio')}
          className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition shadow-lg ${
            activeMode === 'cardio' ? 'bg-[#00E5FF] text-black shadow-[#00E5FF]/20 font-black' : 'glass-card text-slate-400 hover:text-white'
          }`}
        >
          <Activity className="w-4 h-4" />
          30-Min Cardio Tracker
        </button>
      </div>

      {activeMode === 'lift' && (
        <div>
          {!activeWorkout ? (
            <div className="space-y-6">
              {/* Deload Week Banner when active */}
              {isDeloadWeek && (
                <div className="p-4 rounded-2xl bg-[#00E5FF]/15 border border-[#00E5FF]/40 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="w-5 h-5 text-[#00E5FF] shrink-0" />
                    <div>
                      <p className="text-xs font-black uppercase tracking-wider text-[#00E5FF]">
                        Deload Recovery Week Active (-20% Target Load & -1 Working Set)
                      </p>
                      <p className="text-xs text-slate-300">
                        Preserving your training streak while allowing joints, tendons, and CNS to super-compensate.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white">6-Day Workout Week Plan</h2>
                    <p className="text-sm text-slate-400 mt-1">
                      Expand any day to inspect live looping exercise GIFs, dynamic muscle maps, or swap training days.
                    </p>
                  </div>

                  {/* 1-Tap Deload Week Mode Toggle */}
                  <button
                    onClick={toggleDeloadWeek}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-black border transition flex items-center gap-2 self-start sm:self-auto ${
                      isDeloadWeek
                        ? 'bg-[#00E5FF] text-black border-[#00E5FF] shadow-lg shadow-[#00E5FF]/20'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <ShieldAlert className="w-4 h-4" />
                    {isDeloadWeek ? 'Deload Week: ON' : '1-Tap Deload Week'}
                  </button>
                </div>

                {/* Week Plan Cards with Mini MuscleMap & Expandable 56x56px GIF List */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {workoutDays.filter((d) => !d.isRestDay).map((d) => {
                    const isExpanded = expandedDay === d.dayOfWeek;
                    const { primaries, secondaries } = getDayMuscles(d.exercises);
                    const isSwappingThis = swapSourceDay === d.dayOfWeek;

                    return (
                      <div 
                        key={d.dayOfWeek}
                        className="glass-card p-6 rounded-3xl border border-white/10 hover:border-[#C6FF00]/40 transition flex flex-col justify-between space-y-5"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black text-[#C6FF00] uppercase tracking-wider">{d.dayOfWeek}</span>
                              <span className="text-xs text-slate-400">· {d.exercises.length} Exercises</span>
                              <button
                                onClick={() => {
                                  if (!swapSourceDay) {
                                    setSwapSourceDay(d.dayOfWeek);
                                  } else if (swapSourceDay === d.dayOfWeek) {
                                    setSwapSourceDay(null);
                                  } else {
                                    swapWorkoutDays(swapSourceDay, d.dayOfWeek);
                                    setSwapSourceDay(null);
                                  }
                                }}
                                className={`ml-1 px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1 transition ${
                                  isSwappingThis
                                    ? 'bg-[#FFB800] text-black'
                                    : swapSourceDay
                                    ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/40'
                                    : 'bg-white/5 text-slate-400 hover:text-white'
                                }`}
                              >
                                <ArrowLeftRight className="w-3 h-3" />
                                {isSwappingThis ? 'Cancel Swap' : swapSourceDay ? `Swap with ${swapSourceDay}` : 'Swap Day'}
                              </button>
                            </div>
                            <h3 className="text-xl font-black text-white">{d.splitTitle}</h3>
                            <p className="text-xs text-slate-400 line-clamp-2">{d.description}</p>
                          </div>

                          {/* Dynamic Front/Back Mini MuscleMap for this day */}
                          <div className="shrink-0 bg-white/5 p-2.5 rounded-2xl border border-white/10">
                            <MuscleMap primaryMuscle={primaries} secondaryMuscles={secondaries} size="sm" />
                          </div>
                        </div>

                        {/* Expandable Scheduled Exercises with 56x56px Live Looping GIFs */}
                        <div className="border-t border-white/10 pt-4">
                          <button
                            onClick={() => setExpandedDay(isExpanded ? null : d.dayOfWeek)}
                            className="w-full flex items-center justify-between text-xs font-bold text-slate-300 hover:text-[#C6FF00] transition"
                          >
                            <span>{isExpanded ? 'Hide Scheduled Exercises & GIFs' : `Inspect ${d.exercises.length} Exercises & Animated Form GIFs`}</span>
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>

                          {isExpanded && (
                            <div className="mt-4 space-y-2.5">
                              {d.exercises.map((exItem, idx) => {
                                const meta = exercises.find((e) => e.id === exItem.exerciseId);
                                const dispSets = isDeloadWeek ? Math.max(2, exItem.sets - 1) : exItem.sets;
                                return (
                                  <div
                                    key={`${exItem.exerciseId}-${idx}`}
                                    onClick={() => setDemoModalExerciseId(exItem.exerciseId)}
                                    className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition group"
                                  >
                                    <div className="flex items-center gap-3">
                                      {/* 56x56px live looping .gif thumbnail */}
                                      <ExerciseGifCard
                                        exerciseId={exItem.exerciseId}
                                        customMediaUrl={meta?.localGif}
                                        size="xs"
                                        className="shrink-0"
                                      />
                                      <div>
                                        <p className="text-xs font-bold text-white group-hover:text-[#C6FF00] transition">
                                          {idx + 1}. {meta ? meta.name : exItem.exerciseId}
                                        </p>
                                        <p className="text-[11px] text-slate-400">
                                          {meta?.muscleGroup} · {meta?.equipment}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-xs font-mono font-bold text-[#C6FF00] tabular-nums">
                                        {dispSets} × {exItem.repRange}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <button
                          onClick={() => handleLaunchLift(d.dayOfWeek)}
                          className="w-full py-3.5 rounded-2xl bg-[#C6FF00] hover:bg-[#b0e000] font-black text-xs text-black shadow-lg shadow-[#C6FF00]/20 transition flex items-center justify-center gap-2"
                        >
                          <Play className="w-3.5 h-3.5 fill-black" />
                          Start {d.dayOfWeek} Session {isDeloadWeek ? '(Deload -20%)' : ''}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Active Session Header Bar */}
              <div className="glass-card p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="w-3 h-3 rounded-full bg-[#C6FF00] animate-ping" />
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C6FF00]">{activeWorkout.dayOfWeek} Session</span>
                    {activeWorkout.isDeloadSession && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#00E5FF]/20 text-[#00E5FF] text-[10px] font-black">
                        DELOAD WEEK (-20%)
                      </span>
                    )}
                    {wakeLockActive && (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#C6FF00]/20 text-[#C6FF00] text-[10px]">
                        <Lock className="w-3 h-3" /> Wake Lock Active
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-black text-white mt-1">{activeWorkout.splitTitle}</h2>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-center">
                    <p className="text-[10px] uppercase text-slate-400 font-bold">Elapsed Time</p>
                    <p className="text-lg font-mono font-black text-white tabular-nums">
                      {Math.floor(liftElapsed / 60)}:{(liftElapsed % 60).toString().padStart(2, '0')}
                    </p>
                  </div>

                  <button
                    onClick={() => setShowPlateCalc(true)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-bold text-slate-200 transition"
                  >
                    <Calculator className="w-4 h-4 text-[#C6FF00]" />
                    Plate Calc
                  </button>

                  <button
                    onClick={cancelActiveWorkout}
                    className="px-4 py-2.5 rounded-2xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-xs font-bold text-red-300 transition"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleFinishLift}
                    className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#C6FF00] to-[#99cc00] hover:opacity-90 font-black text-xs text-black shadow-xl shadow-[#C6FF00]/30 transition"
                  >
                    Finish Workout
                  </button>
                </div>
              </div>

              {/* Exercise Log Cards with 72x72px Live Animated GIFs & Superset Auto-Jump */}
              <div className="space-y-6">
                {activeWorkout.exercises.map((exLog, exIdx) => {
                  const setupPin = exerciseSetupPins[exLog.exerciseId];
                  const isSuperset = Boolean(exLog.supersetGroupId);
                  return (
                    <div
                      key={exLog.id}
                      id={`exercise-card-${exLog.id}`}
                      className={`glass-card p-6 rounded-3xl space-y-4 transition ${
                        isSuperset ? 'border-2 border-[#00E5FF]/50' : ''
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          {/* 72x72px Live Animated GIF Thumbnail */}
                          <ExerciseGifCard
                            exerciseId={exLog.exerciseId}
                            size="sm"
                            showBadge={true}
                            onClick={() => setDemoModalExerciseId(exLog.exerciseId)}
                            className="shrink-0 shadow-xl"
                          />

                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-bold text-[#C6FF00]">0{exIdx + 1}</span>
                              <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-slate-300">{exLog.muscleGroup}</span>
                              {isSuperset && (
                                <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00E5FF]/20 text-[#00E5FF] text-[10px] font-black">
                                  <Link2 className="w-3 h-3" /> SUPERSET AUTO-JUMP
                                </span>
                              )}
                              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C6FF00]/15 text-[#C6FF00] text-[10px] font-bold">
                                <TrendingUp className="w-3 h-3" /> Target: {activeWorkout.isDeloadSession ? '57.5 kg (Deload)' : '72.5 kg × 10'}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold text-white mt-1">{exLog.exerciseName}</h3>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          <button
                            onClick={() => toggleSupersetOnExercise(exLog.id)}
                            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1 transition ${
                              isSuperset
                                ? 'bg-[#00E5FF] text-black border-[#00E5FF] font-black'
                                : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                            }`}
                          >
                            <Link2 className="w-3.5 h-3.5" />
                            {isSuperset ? 'Unlink Superset' : 'Superset'}
                          </button>
                          <button
                            onClick={() => handleFillLastSession(exLog.id, exLog.exerciseId)}
                            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 transition"
                          >
                            Fill Last
                          </button>
                          <button
                            onClick={() => handleAddWarmupSets(exLog.id)}
                            className="px-3 py-1.5 rounded-xl bg-[#C6FF00]/10 hover:bg-[#C6FF00]/20 border border-[#C6FF00]/30 text-xs font-semibold text-[#C6FF00] transition"
                          >
                            + Warm-up
                          </button>
                          <button
                            onClick={() => addSetToExercise(exLog.id)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Set
                          </button>
                        </div>
                      </div>

                      {/* Equipment Setup Memory Pin */}
                      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs">
                        <Pin className="w-3.5 h-3.5 text-[#FFB800] shrink-0" />
                        {editingSetupPinId === exLog.exerciseId ? (
                          <div className="flex items-center gap-2 w-full">
                            <input
                              type="text"
                              value={setupPinInput}
                              onChange={(e) => setSetupPinInput(e.target.value)}
                              placeholder="e.g. Seat #4 · Cable #7"
                              className="bg-black/40 border border-white/20 rounded-lg px-2.5 py-1 text-white w-full"
                            />
                            <button
                              onClick={() => {
                                saveSetupPin(exLog.exerciseId, setupPinInput);
                                setEditingSetupPinId(null);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-[#C6FF00] text-black font-black"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between w-full">
                            <span className="text-slate-300 font-mono">Setup: <strong className="text-white">{setupPin || 'No setup pin saved'}</strong></span>
                            <button
                              onClick={() => {
                                setEditingSetupPinId(exLog.exerciseId);
                                setSetupPinInput(setupPin || '');
                              }}
                              className="text-[#C6FF00] hover:text-white font-semibold"
                            >
                              Edit Pin
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Set Matrix Table with Rest-Pause (RP) & Volt Glow Sweep */}
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-white/10 text-xs font-bold uppercase tracking-wider text-slate-400">
                              <th className="py-2.5 px-3">Set</th>
                              <th className="py-2.5 px-3">Type</th>
                              <th className="py-2.5 px-3">Previous</th>
                              <th className="py-2.5 px-3">Kg (Steppers)</th>
                              <th className="py-2.5 px-3">Reps</th>
                              <th className="py-2.5 px-3 text-center">Done</th>
                              <th className="py-2.5 px-3"></th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {exLog.sets.map((setObj) => (
                              <tr key={setObj.id} className={setObj.completed ? 'bg-[#C6FF00]/10 volt-glow transition-all' : ''}>
                                <td className="py-3 px-3 text-sm font-bold text-white tabular-nums">#{setObj.setNumber}</td>
                                <td className="py-3 px-3">
                                  <select
                                    value={setObj.type}
                                    onChange={(e) => updateSetLog(exLog.id, setObj.id, { type: e.target.value as SetType })}
                                    className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-xs text-white"
                                  >
                                    <option value="W" className="bg-[#14161C]">W · Warm-up</option>
                                    <option value="N" className="bg-[#14161C]">N · Normal</option>
                                    <option value="D" className="bg-[#14161C]">D · Drop Set</option>
                                    <option value="F" className="bg-[#14161C]">F · Failure</option>
                                    <option value="RP" className="bg-[#14161C]">RP · Rest-Pause</option>
                                  </select>
                                </td>
                                <td className="py-3 px-3 text-xs text-slate-400 font-mono tabular-nums">
                                  {setObj.previousWeight ? `${setObj.previousWeight} kg × ${setObj.previousReps}` : '—'}
                                </td>
                                <td className="py-3 px-3">
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      onClick={() => updateSetLog(exLog.id, setObj.id, { weight: Math.max(0, setObj.weight - 2.5) })}
                                      className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 text-white font-bold flex items-center justify-center text-xs"
                                    >
                                      -
                                    </button>
                                    <input
                                      type="number"
                                      value={setObj.weight}
                                      onChange={(e) => updateSetLog(exLog.id, setObj.id, { weight: Number(e.target.value) })}
                                      className="w-16 bg-white/5 border border-white/10 rounded-xl px-2 py-1.5 text-sm font-mono text-white tabular-nums text-center"
                                    />
                                    <button
                                      onClick={() => updateSetLog(exLog.id, setObj.id, { weight: setObj.weight + 2.5 })}
                                      className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 text-white font-bold flex items-center justify-center text-xs"
                                    >
                                      +
                                    </button>
                                  </div>
                                </td>
                                <td className="py-3 px-3">
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      onClick={() => updateSetLog(exLog.id, setObj.id, { reps: Math.max(0, setObj.reps - 1) })}
                                      className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 text-white font-bold flex items-center justify-center text-xs"
                                    >
                                      -
                                    </button>
                                    <input
                                      type="number"
                                      value={setObj.reps}
                                      onChange={(e) => updateSetLog(exLog.id, setObj.id, { reps: Number(e.target.value) })}
                                      className="w-16 bg-white/5 border border-white/10 rounded-xl px-2 py-1.5 text-sm font-mono text-white tabular-nums text-center"
                                    />
                                    <button
                                      onClick={() => updateSetLog(exLog.id, setObj.id, { reps: setObj.reps + 1 })}
                                      className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 text-white font-bold flex items-center justify-center text-xs"
                                    >
                                      +
                                    </button>
                                  </div>
                                </td>
                                <td className="py-3 px-3 text-center">
                                  <button
                                    onClick={() =>
                                      handleToggleSetComplete(
                                        exLog.id,
                                        setObj.id,
                                        setObj.setNumber,
                                        setObj.completed,
                                        setObj.weight,
                                        setObj.reps,
                                        exLog.exerciseName
                                      )
                                    }
                                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition mx-auto ${
                                      setObj.completed ? 'bg-[#C6FF00] text-black font-black shadow-lg shadow-[#C6FF00]/40' : 'bg-white/10 text-slate-400 hover:bg-white/20'
                                    }`}
                                  >
                                    <Check className="w-4 h-4 stroke-[3]" />
                                  </button>
                                </td>
                                <td className="py-3 px-3 text-right">
                                  <button onClick={() => removeSetFromExercise(exLog.id, setObj.id)} className="text-slate-500 hover:text-red-400 transition p-1">
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* --- CARDIO TRACKER VIEW --- */}
      {activeMode === 'cardio' && (
        <div className="glass-card p-8 rounded-3xl max-w-2xl mx-auto space-y-6 text-center">
          <div className="w-16 h-16 bg-[#00E5FF]/20 border border-[#00E5FF]/30 rounded-2xl flex items-center justify-center mx-auto text-[#00E5FF]">
            <Activity className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#00E5FF]">Cardio Endurance Pillar</span>
            <h2 className="text-3xl font-black text-white mt-1">30-Minute Cardio Session</h2>
            <p className="text-sm text-slate-400 mt-1">Live telemetry with auto-wake screen lock.</p>
          </div>

          {!activeCardio ? (
            <div className="space-y-6 pt-4">
              <div className="grid grid-cols-2 gap-3">
                {(['Treadmill Walking', 'Outdoor Walking', 'Cycling', 'Elliptical'] as CardioModality[]).map((mod) => (
                  <button
                    key={mod}
                    onClick={() => startCardio(mod)}
                    className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition group"
                  >
                    <p className="text-xs text-slate-400 group-hover:text-[#00E5FF]">Modality</p>
                    <p className="text-sm font-bold text-white mt-1">{mod}</p>
                  </button>
                ))}
              </div>

              <button
                onClick={() => startCardio('Treadmill Walking')}
                className="w-full py-4 rounded-2xl bg-[#00E5FF] hover:bg-[#00ccde] font-black text-black shadow-xl shadow-[#00E5FF]/20 transition"
              >
                Start Live Cardio Timer
              </button>
            </div>
          ) : (
            <div className="space-y-6 pt-4">
              <div className="p-8 rounded-3xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 space-y-2">
                <p className="text-xs uppercase tracking-widest text-[#00E5FF] font-black">{activeCardio.modality}</p>
                <p className="text-5xl font-mono font-black text-white tabular-nums">
                  {Math.floor(activeCardio.elapsedSeconds / 60)}:{(activeCardio.elapsedSeconds % 60).toString().padStart(2, '0')}
                </p>
                <p className="text-xs text-slate-400">Target: 30:00</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 text-left">
                  <label className="text-xs text-slate-400">Distance (km)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={activeCardio.distanceKm}
                    onChange={(e) => updateActiveCardio({ distanceKm: Number(e.target.value) })}
                    className="w-full mt-1 bg-white/15 border border-white/10 rounded-xl px-3 py-2 font-mono text-white"
                  />
                </div>
                <div className="p-4 rounded-2xl bg-white/5 text-left">
                  <label className="text-xs text-slate-400">Speed (km/h)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={activeCardio.speedKmh}
                    onChange={(e) => updateActiveCardio({ speedKmh: Number(e.target.value) })}
                    className="w-full mt-1 bg-white/15 border border-white/10 rounded-xl px-3 py-2 font-mono text-white"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={cancelActiveCardio} className="w-1/2 py-3.5 rounded-2xl bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold transition">Discard</button>
                <button onClick={() => {
                  const s = finishActiveCardio();
                  if (s) confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
                }} className="w-1/2 py-3.5 rounded-2xl bg-[#00E5FF] hover:bg-[#00ccde] font-black text-black shadow-lg transition">Finish Cardio</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Plate Calculator Modal */}
      {showPlateCalc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-md rounded-3xl glass-panel p-8 space-y-6 border border-white/15">
            <h3 className="text-xl font-bold text-white">Barbell Plate Calculator</h3>
            <p className="text-xs text-slate-400">Calculates exact plates per side for standard 20 kg bar.</p>

            <div>
              <label className="text-xs text-slate-400">Target Total Weight (kg)</label>
              <input
                type="number"
                value={plateTargetWeight}
                onChange={(e) => setPlateTargetWeight(Number(e.target.value))}
                className="w-full mt-2 bg-white/10 border border-white/10 rounded-2xl px-4 py-3 font-mono text-white text-lg"
              />
            </div>

            <div className="p-4 rounded-2xl bg-white/5 space-y-2">
              <p className="text-xs text-slate-400">Plates needed per side:</p>
              {(() => {
                const perSide = Math.max(0, (plateTargetWeight - 20) / 2);
                const plates = [20, 15, 10, 5, 2.5, 1.25];
                let rem = perSide;
                const breakdown: { weight: number; count: number }[] = [];
                plates.forEach((p) => {
                  const count = Math.floor(rem / p);
                  if (count > 0) {
                    breakdown.push({ weight: p, count });
                    rem -= count * p;
                  }
                });

                if (breakdown.length === 0) return <p className="text-sm font-bold text-white">Only empty 20 kg bar</p>;

                return breakdown.map((b, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-[#C6FF00] font-bold">{b.weight} kg plate</span>
                    <span className="text-white font-mono">× {b.count}</span>
                  </div>
                ));
              })()}
            </div>

            <button onClick={() => setShowPlateCalc(false)} className="w-full py-3 rounded-2xl bg-[#C6FF00] font-black text-black transition">Close</button>
          </div>
        </div>
      )}

      {/* Full Form Coach Sheet Modal (Large Looping GIF + MuscleMap + Instructions) */}
      {demoModalExerciseId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel p-6 sm:p-8 space-y-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-[#C6FF00]">
                  {demoExerciseMeta?.muscleGroup || 'Target Muscle'} · {demoExerciseMeta?.equipment || 'Equipment'}
                </span>
                <h3 className="text-2xl font-black text-white mt-0.5">
                  {demoExerciseMeta?.name || 'Form Coach Sheet'}
                </h3>
              </div>
              <button onClick={() => setDemoModalExerciseId(null)} className="p-2 rounded-full bg-white/10 text-slate-300 hover:text-white">✕</button>
            </div>

            {/* Side-by-side Large Looping GIF & Primary/Secondary MuscleMap */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2">
                <ExerciseGifCard
                  exerciseId={demoModalExerciseId}
                  customMediaUrl={demoExerciseMeta?.localGif}
                  size="lg"
                  showBadge={true}
                />
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Muscle Activation
                </span>
                <MuscleMap
                  primaryMuscle={demoExerciseMeta?.muscleGroup || 'Chest'}
                  secondaryMuscles={demoExerciseMeta?.secondaryMuscles || []}
                />
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-200 bg-white/5 p-5 rounded-2xl border border-white/10">
              <p className="text-[#C6FF00] font-black uppercase tracking-wider mb-2">Step-by-Step Instructions:</p>
              {(demoExerciseMeta?.instructions || [
                'Retract scapula and establish stable foot contact.',
                'Control the eccentric lowering phase for 2 full seconds.',
                'Drive forcefully through peak concentric contraction.'
              ]).map((step, i) => (
                <p key={i} className="leading-relaxed">
                  <strong className="text-[#C6FF00]">0{i + 1}.</strong> {step}
                </p>
              ))}
            </div>

            <button onClick={() => setDemoModalExerciseId(null)} className="w-full py-3.5 rounded-2xl bg-[#C6FF00] font-black text-black text-xs">
              Got it, resume workout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
