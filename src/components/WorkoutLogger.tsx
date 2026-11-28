import React, { useState, useEffect, useRef } from 'react';
import {
  SetType,
  CardioModality,
  MuscleGroup,
  LoadModifier,
  FormQuality,
  ProgressionModel
} from '../types/forma';
import { useFormaStore, SPLIT_TEMPLATES } from '../store/formaStore';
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
  ArrowLeftRight,
  MoreHorizontal,
  ArrowDownToLine,
  RefreshCw,
  Mic,
  Maximize2,
  Minimize2,
  Layers,
  RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ExerciseGifCard } from './ExerciseGifCard';
import { MuscleMap } from './MuscleMap';
import { ViktryLogo } from './ViktryLogo';
import { toPng } from 'html-to-image';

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
    deferActiveExercise,
    swapActiveExercise,
    finishActiveWorkout,
    cancelActiveWorkout,
    startCardio,
    updateActiveCardio,
    finishActiveCardio,
    cancelActiveCardio,
    startRestTimer,
    restTimer,
    exerciseSetupPins,
    saveSetupPin,
    workoutSessions,
    isDeloadWeek,
    toggleDeloadWeek,
    swapWorkoutDays,
    saveSessionFeedback,
    availableEquipment,
    effortScale,
    setEffortScale,
    progressionModels,
    setExerciseProgressionModel,
    activeTemplateId,
    applySplitTemplate
  } = useFormaStore();

  const [activeMode, setActiveMode] = useState<'lift' | 'cardio'>('lift');
  const [expandedDay, setExpandedDay] = useState<string | null>('Tuesday');
  const [swapSourceDay, setSwapSourceDay] = useState<string | null>(null);
  const [showTemplatesDrawer, setShowTemplatesDrawer] = useState(false);

  const [liftElapsed, setLiftElapsed] = useState(0);
  const [gymRunFocusMode, setGymRunFocusMode] = useState(false);
  const [focusExIndex, setFocusExIndex] = useState(0);

  const [expandedSetIds, setExpandedSetIds] = useState<Record<string, boolean>>({});
  const [smartSwapTargetLogId, setSmartSwapTargetLogId] = useState<string | null>(null);
  const [voiceActiveExLogId, setVoiceActiveExLogId] = useState<string | null>(null);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [isListeningSpeech, setIsListeningSpeech] = useState(false);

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
          // ignore in iframe if blocked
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

  // Compute Ghost Racer best previous performance for an exercise
  const getGhostBenchmark = (exerciseId: string) => {
    let bestWeight = 70;
    let bestReps = 9;
    workoutSessions.forEach((s) => {
      s.exercises.forEach((e) => {
        if (e.exerciseId === exerciseId) {
          e.sets.forEach((st) => {
            if (st.completed && st.weight >= bestWeight) {
              bestWeight = st.weight;
              bestReps = st.reps;
            }
          });
        }
      });
    });
    return { bestWeight, bestReps };
  };

  const handleLaunchLift = (dayOfWeek: string) => {
    const dayData = workoutDays.find((d) => d.dayOfWeek === dayOfWeek);
    if (!dayData) return;

    const baseWeight = isDeloadWeek ? 55 : 70;
    const exerciseLogs = dayData.exercises.map((item, idx) => {
      const meta = exercises.find((e) => e.id === item.exerciseId);
      const targetSetCount = isDeloadWeek ? Math.max(2, item.sets - 1) : item.sets;
      const ghost = getGhostBenchmark(item.exerciseId);
      return {
        id: `el-${Date.now()}-${idx}`,
        exerciseId: item.exerciseId,
        exerciseName: meta ? meta.name : 'Exercise',
        muscleGroup: meta ? meta.muscleGroup : ('Chest' as MuscleGroup),
        progressionModel: progressionModels[item.exerciseId] || 'double',
        skipped: false,
        sets: Array.from({ length: targetSetCount }).map((_, sIdx) => ({
          id: `set-${Date.now()}-${idx}-${sIdx}`,
          setNumber: sIdx + 1,
          type: (sIdx === 0 ? 'W' : 'N') as SetType,
          weight: baseWeight,
          reps: 10,
          rpe: 8,
          rir: 2,
          tempo: '3-0-1-0',
          actualRestSec: item.restSeconds || 90,
          sideMode: 'bilateral' as const,
          loadModifier: 'standard' as const,
          gripStance: 'Standard',
          formQuality: 'Clean' as const,
          completed: false,
          previousWeight: ghost.bestWeight,
          previousReps: ghost.bestReps
        }))
      };
    });
    startWorkout(dayOfWeek, dayData.splitTitle, exerciseLogs);
    setLiftElapsed(0);
    setFocusExIndex(0);
  };

  const handleFinishLift = () => {
    const session = finishActiveWorkout({ pumpRating, jointComfort });
    if (session) {
      if ('vibrate' in navigator) navigator.vibrate([50, 100, 50]);
      confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
      setCompletedSummary(session);
      setGymRunFocusMode(false);
    }
  };

  const handleExportFlexCard = async () => {
    if (flexCardRef.current) {
      try {
        const dataUrl = await toPng(flexCardRef.current, { cacheBust: true });
        const link = document.createElement('a');
        link.download = `vijtry-flex-story-${new Date().toISOString().split('T')[0]}.png`;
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
      const warmup1 = {
        id: `su-1-${Date.now()}`,
        setNumber: 1,
        type: 'W' as SetType,
        weight: Math.round(workingWeight * 0.5),
        reps: 8,
        completed: false
      };
      const warmup2 = {
        id: `su-2-${Date.now()}`,
        setNumber: 2,
        type: 'W' as SetType,
        weight: Math.round(workingWeight * 0.75),
        reps: 4,
        completed: false
      };
      return {
        ...ex,
        sets: [warmup1, warmup2, ...ex.sets.map((s, idx) => ({ ...s, setNumber: idx + 3 }))]
      };
    });
    updateActiveWorkout({ exercises: updated });
  };

  const handleFillLastSession = (exerciseLogId: string, exerciseId: string) => {
    if (!activeWorkout) return;
    const lastSession = workoutSessions.find((s) =>
      s.exercises.some((e) => e.exerciseId === exerciseId)
    );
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

  // Hands-Free Voice-to-Set Parser ("80 kg for 10 reps RPE 8.5")
  const applyVoiceCommandToExercise = (exLogId: string, rawText: string) => {
    if (!activeWorkout || !rawText.trim()) return;
    const ex = activeWorkout.exercises.find((e) => e.id === exLogId);
    if (!ex) return;

    const targetSet = ex.sets.find((s) => !s.completed) || ex.sets[ex.sets.length - 1];
    if (!targetSet) return;

    const weightMatch = rawText.match(/(\d+(?:\.\d+)?)\s*(?:kg|kgs|kilos|lbs|pounds)/i);
    const repsMatch = rawText.match(/(\d+)\s*(?:reps|rep|times)/i);
    const rpeMatch = rawText.match(/rpe\s*(\d+(?:\.\d+)?)/i);
    const numbersOnly = rawText.match(/\d+(?:\.\d+)?/g);

    const parsedWeight = weightMatch
      ? Number(weightMatch[1])
      : numbersOnly && numbersOnly[0]
      ? Number(numbersOnly[0])
      : targetSet.weight;
    const parsedReps = repsMatch
      ? Number(repsMatch[1])
      : numbersOnly && numbersOnly[1]
      ? Number(numbersOnly[1])
      : targetSet.reps;
    const parsedRpe = rpeMatch
      ? Number(rpeMatch[1])
      : numbersOnly && numbersOnly[2]
      ? Number(numbersOnly[2])
      : targetSet.rpe || 8;

    updateSetLog(exLogId, targetSet.id, {
      weight: parsedWeight,
      reps: parsedReps,
      rpe: Math.min(10, Math.max(6, parsedRpe))
    });

    setSupersetToast(
      `Voice Set Logged → Set #${targetSet.setNumber}: ${parsedWeight} kg × ${parsedReps} reps (RPE ${parsedRpe})`
    );
    setTimeout(() => setSupersetToast(null), 3500);
    setVoiceActiveExLogId(null);
    setVoiceTranscript('');
  };

  const handleStartWebSpeech = (exLogId: string) => {
    setVoiceActiveExLogId(exLogId);
    const SpeechRec =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceTranscript('82.5 kg for 10 reps RPE 8.5');
      return;
    }
    try {
      const recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      setIsListeningSpeech(true);
      recognition.onresult = (event: any) => {
        const spoken = event.results?.[0]?.[0]?.transcript || '';
        setVoiceTranscript(spoken);
        setIsListeningSpeech(false);
        if (spoken) {
          applyVoiceCommandToExercise(exLogId, spoken);
        }
      };
      recognition.onerror = () => {
        setIsListeningSpeech(false);
        if (!voiceTranscript) setVoiceTranscript('82.5 kg for 10 reps RPE 8.5');
      };
      recognition.onend = () => {
        setIsListeningSpeech(false);
      };
      recognition.start();
    } catch {
      setIsListeningSpeech(false);
      setVoiceTranscript('82.5 kg for 10 reps RPE 8.5');
    }
  };

  // Superset / Triset / Circuit Auto-Jump & Ghost PR detection handler
  const handleToggleSetComplete = (
    exLogId: string,
    setId: string,
    setNumber: number,
    currentCompleted: boolean,
    weight: number,
    reps: number,
    exerciseName: string,
    exerciseId: string
  ) => {
    const nextState = !currentCompleted;
    const elapsedRest = restTimer.totalSeconds
      ? Math.max(30, restTimer.totalSeconds - restTimer.secondsRemaining)
      : 90;
    updateSetLog(exLogId, setId, {
      completed: nextState,
      actualRestSec: elapsedRest
    });

    if (nextState && activeWorkout) {
      if ('vibrate' in navigator) navigator.vibrate(25);

      const exIdx = activeWorkout.exercises.findIndex((e) => e.id === exLogId);
      const currentEx = activeWorkout.exercises[exIdx];

      // Check if part of a Superset (2), Triset (3), or Circuit (4+)
      if (currentEx?.supersetGroupId) {
        const groupExercises = activeWorkout.exercises.filter(
          (e) => e.supersetGroupId === currentEx.supersetGroupId
        );
        const posInGroup = groupExercises.findIndex((e) => e.id === currentEx.id);
        const isLastInChain = posInGroup === groupExercises.length - 1;
        const nextPartner = !isLastInChain ? groupExercises[posInGroup + 1] : null;
        const groupLabel =
          groupExercises.length === 2
            ? 'Superset'
            : groupExercises.length === 3
            ? 'Triset'
            : 'Circuit';

        if (nextPartner) {
          const partnerEl = document.getElementById(`exercise-card-${nextPartner.id}`);
          if (partnerEl) {
            partnerEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          setSupersetToast(
            `${groupLabel} Auto-Jump (${posInGroup + 1}/${groupExercises.length}) → ${nextPartner.exerciseName} (Set #${setNumber})`
          );
          setTimeout(() => setSupersetToast(null), 3200);
        } else {
          // Completed final exercise in Superset/Triset/Circuit chain — trigger main Rest Timer!
          const firstPartner = groupExercises[0];
          if (firstPartner) {
            const firstEl = document.getElementById(`exercise-card-${firstPartner.id}`);
            if (firstEl) {
              firstEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }
          startRestTimer(90, `${groupLabel} Round #${setNumber}`);
        }
      } else {
        startRestTimer(90, exerciseName);
      }

      const ghost = getGhostBenchmark(exerciseId);
      if (weight > ghost.bestWeight || (weight === ghost.bestWeight && reps > ghost.bestReps)) {
        setPrToast(`NEW PR UNLOCKED: ${exerciseName} — ${weight} kg × ${reps} reps!`);
        setTimeout(() => setPrToast(null), 4000);
      }
    }
  };

  if (completedSummary) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 space-y-6 pb-28">
        <div
          ref={summaryCardRef}
          className="glass-panel p-6 sm:p-10 rounded-3xl text-center space-y-6 relative overflow-hidden"
        >
          <div className="flex justify-center">
            <ViktryLogo size="lg" subtitle="100% Free Personal Fitness Command Center" />
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
              {completedSummary.splitTitle}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {completedSummary.date} · High Intensity Session Complete
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 py-6 border-y border-white/10">
            <div className="p-4 rounded-2xl bg-white/5">
              <p className="text-xs text-slate-400">Duration</p>
              <p className="text-xl font-extrabold text-white mt-1 tabular-nums">
                {Math.floor(completedSummary.durationSeconds / 60)}m
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5">
              <p className="text-xs text-slate-400">Completed Sets</p>
              <p className="text-xl font-extrabold text-white mt-1 tabular-nums">
                {completedSummary.completedSetsCount}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5">
              <p className="text-xs text-slate-400">Total Tonnage</p>
              <p className="text-xl font-extrabold text-[#C6FF00] mt-1 tabular-nums">
                {completedSummary.totalVolume} kg
              </p>
            </div>
          </div>

          {/* 2-Tap Post-Workout Muscle Check-In */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#C6FF00]">
              Post-Workout Muscle Feedback (Included in VIJTRY AI Coach Export)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Muscle Pump</label>
                <div className="flex gap-1.5">
                  {(['Low', 'Good', 'Insane'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        setPumpRating(p);
                        saveSessionFeedback(completedSummary.id, p, jointComfort);
                      }}
                      className={`min-h-[44px] flex-1 py-2 rounded-xl text-xs font-bold transition ${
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
                      type="button"
                      onClick={() => {
                        setJointComfort(j);
                        saveSessionFeedback(completedSummary.id, pumpRating, j);
                      }}
                      className={`min-h-[44px] flex-1 py-2 rounded-xl text-xs font-bold transition ${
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

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowFlexCardModal(true)}
              className="min-h-[48px] w-1/2 py-3.5 rounded-2xl bg-[#C6FF00] hover:opacity-90 text-black font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg transition"
            >
              <Share2 className="w-4 h-4" />
              Generate 9:16 Flex Card
            </button>
            <button
              type="button"
              onClick={() => setCompletedSummary(null)}
              className="min-h-[48px] w-1/2 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 font-bold text-xs text-white transition"
            >
              Return to Plan
            </button>
          </div>
        </div>

        {/* Viral 9:16 Flex Card Modal with VIKTRY Watermark */}
        {showFlexCardModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
            <div className="w-full max-w-sm rounded-3xl glass-panel p-6 space-y-6 border border-[#C6FF00]/40 text-center relative">
              <div
                ref={flexCardRef}
                className="w-full aspect-[9/16] bg-gradient-to-b from-[#121622] to-[#080A0F] rounded-2xl p-6 border border-[#C6FF00]/30 flex flex-col justify-between text-left relative overflow-hidden"
              >
                <div>
                  <ViktryLogo size="sm" />
                  <h3 className="text-2xl font-extrabold text-white mt-3">
                    {completedSummary.splitTitle}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {completedSummary.date} · Pump: {pumpRating}
                  </p>
                </div>

                <div className="space-y-4 my-auto">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-[11px] text-slate-400">Total Lifted Volume</p>
                    <p className="text-3xl font-extrabold text-[#C6FF00] tabular-nums mt-0.5">
                      {completedSummary.totalVolume} kg
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {completedSummary.completedSetsCount} verified working sets logged
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-[11px] text-slate-400">Session Duration</p>
                    <p className="text-xl font-bold text-white mt-0.5">
                      {Math.floor(completedSummary.durationSeconds / 60)} Minutes of Pure Intensity
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="text-[10px] font-bold text-slate-300 tracking-wider">
                    TRAINED WITH VIJTRY
                  </span>
                  <span className="text-[10px] font-mono text-[#C6FF00]">OWN THE REP</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleExportFlexCard}
                  className="min-h-[44px] w-full py-3 rounded-2xl bg-[#C6FF00] text-black font-extrabold text-xs flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Story PNG
                </button>
                <button
                  type="button"
                  onClick={() => setShowFlexCardModal(false)}
                  className="min-h-[44px] px-4 py-3 rounded-2xl bg-white/10 text-white text-xs font-semibold"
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

  const demoExerciseMeta = demoModalExerciseId
    ? exercises.find((e) => e.id === demoModalExerciseId)
    : null;

  // Smart Swap Candidate Finder (3 biomechanically equivalent alternatives filtered by My Gym Equipment)
  const smartSwapTargetLog = activeWorkout?.exercises.find(
    (e) => e.id === smartSwapTargetLogId
  );
  const smartSwapCandidates = smartSwapTargetLog
    ? exercises
        .filter(
          (ex) =>
            ex.muscleGroup === smartSwapTargetLog.muscleGroup &&
            ex.id !== smartSwapTargetLog.exerciseId &&
            availableEquipment[ex.equipment] !== false
        )
        .slice(0, 3)
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 pb-28 space-y-6">
      {/* PR Celebration Toast */}
      {prToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-2xl bg-[#FFB800] px-5 py-3 text-black font-extrabold text-xs sm:text-sm shadow-2xl">
          <Award className="w-5 h-5 fill-black shrink-0" />
          <span>{prToast}</span>
        </div>
      )}

      {/* Superset / Triset / Voice Toast */}
      {supersetToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-2xl bg-[#00E5FF] px-5 py-2.5 text-black font-extrabold text-xs shadow-2xl">
          <Link2 className="w-4 h-4 shrink-0" />
          <span>{supersetToast}</span>
        </div>
      )}

      {/* Mode Switcher Tabs */}
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setActiveMode('lift')}
          className={`min-h-[44px] flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition shadow-lg whitespace-nowrap ${
            activeMode === 'lift'
              ? 'bg-[#C6FF00] text-black font-extrabold'
              : 'glass-card text-slate-400 hover:text-white'
          }`}
        >
          <Dumbbell className="w-4 h-4" />
          Strength Plan & Logger
        </button>
        <button
          type="button"
          onClick={() => setActiveMode('cardio')}
          className={`min-h-[44px] flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition shadow-lg whitespace-nowrap ${
            activeMode === 'cardio'
              ? 'bg-[#00E5FF] text-black font-extrabold'
              : 'glass-card text-slate-400 hover:text-white'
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
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#00E5FF]">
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
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-[#C6FF00]">
                      Active Split Template: {SPLIT_TEMPLATES[activeTemplateId]?.name || 'VIJTRY 6-Day Hypertrophy'}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                      Workout Week Plan &amp; Human Muscle Maps
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                      Expand any day to inspect live looping exercise GIFs, realistic human muscle maps, or switch split templates.
                    </p>
                  </div>

                  {/* Template Switcher & 1-Tap Deload Week Mode Toggle */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowTemplatesDrawer(!showTemplatesDrawer)}
                      className="min-h-[44px] px-4 py-2.5 rounded-2xl text-xs font-bold bg-white/10 hover:bg-white/15 text-white border border-white/15 flex items-center gap-2 transition"
                    >
                      <Layers className="w-4 h-4 text-[#C6FF00]" />
                      Switch / Browse Templates
                    </button>

                    {activeTemplateId !== 'vijtry-6day' && (
                      <button
                        type="button"
                        onClick={() => applySplitTemplate('vijtry-6day')}
                        className="min-h-[44px] px-3.5 py-2.5 rounded-2xl text-xs font-bold bg-[#FFB800]/20 border border-[#FFB800]/40 text-[#FFB800] flex items-center gap-1.5 transition"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset to VIJTRY Default
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={toggleDeloadWeek}
                      className={`min-h-[44px] px-4 py-2.5 rounded-2xl text-xs font-extrabold border transition flex items-center gap-2 ${
                        isDeloadWeek
                          ? 'bg-[#00E5FF] text-black border-[#00E5FF]'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <ShieldAlert className="w-4 h-4" />
                      {isDeloadWeek ? 'Deload Week: ON' : '1-Tap Deload Week'}
                    </button>
                  </div>
                </div>

                {/* 5.6 Starter Split Templates Drawer */}
                {showTemplatesDrawer && (
                  <div className="p-5 rounded-2xl bg-black/50 border border-[#C6FF00]/40 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-bold text-white">
                          Proven Starter Split Templates
                        </h3>
                        <p className="text-xs text-slate-400">
                          Tap any template to load it immediately. You can always reset to VIJTRY&apos;s 6-Day Default in 1 tap.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => applySplitTemplate('vijtry-6day')}
                        className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-[#C6FF00]"
                      >
                        Reset to VIJTRY Default
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {Object.values(SPLIT_TEMPLATES).map((tpl) => {
                        const isCurrent = activeTemplateId === tpl.id;
                        return (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => {
                              applySplitTemplate(tpl.id);
                              setShowTemplatesDrawer(false);
                            }}
                            className={`p-4 rounded-2xl text-left border transition flex flex-col justify-between gap-2 ${
                              isCurrent
                                ? 'bg-[#C6FF00]/15 border-[#C6FF00] text-white'
                                : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-bold text-white">{tpl.name}</span>
                                {isCurrent && (
                                  <span className="text-[10px] font-extrabold text-[#C6FF00]">
                                    ACTIVE
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-400 mt-1">{tpl.subtitle}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Week Plan Cards with Realistic Human MuscleMap & Expandable 56x56px GIF List */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {workoutDays
                    .filter((d) => !d.isRestDay)
                    .map((d) => {
                      const isExpanded = expandedDay === d.dayOfWeek;
                      const { primaries, secondaries } = getDayMuscles(d.exercises);
                      const isSwappingThis = swapSourceDay === d.dayOfWeek;

                      return (
                        <div
                          key={d.dayOfWeek}
                          className="glass-card p-5 sm:p-6 rounded-3xl border border-white/10 hover:border-[#C6FF00]/40 transition flex flex-col justify-between space-y-5"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs font-extrabold text-[#C6FF00] uppercase tracking-wider">
                                  {d.dayOfWeek}
                                </span>
                                <span className="text-xs text-slate-400">
                                  · {d.exercises.length} Exercises
                                </span>
                                <button
                                  type="button"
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
                                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 transition ${
                                    isSwappingThis
                                      ? 'bg-[#FFB800] text-black'
                                      : swapSourceDay
                                      ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/40'
                                      : 'bg-white/5 text-slate-400 hover:text-white'
                                  }`}
                                >
                                  <ArrowLeftRight className="w-3 h-3" />
                                  {isSwappingThis
                                    ? 'Cancel Swap'
                                    : swapSourceDay
                                    ? `Swap with ${swapSourceDay}`
                                    : 'Swap Day'}
                                </button>
                              </div>
                              <h3 className="text-xl font-extrabold text-white">{d.splitTitle}</h3>
                              <p className="text-xs text-slate-400 line-clamp-2">{d.description}</p>
                            </div>

                            {/* Realistic Front/Back Human MuscleMap for this day */}
                            <div className="shrink-0 bg-black/40 p-2.5 rounded-2xl border border-white/10">
                              <MuscleMap
                                primaryMuscle={primaries}
                                secondaryMuscles={secondaries}
                                size="sm"
                              />
                            </div>
                          </div>

                          {/* Expandable Scheduled Exercises with 56x56px Live Looping GIFs */}
                          <div className="border-t border-white/10 pt-4">
                            <button
                              type="button"
                              onClick={() => setExpandedDay(isExpanded ? null : d.dayOfWeek)}
                              className="min-h-[40px] w-full flex items-center justify-between text-xs font-bold text-slate-300 hover:text-[#C6FF00] transition"
                            >
                              <span>
                                {isExpanded
                                  ? 'Hide Scheduled Exercises & GIFs'
                                  : `Inspect ${d.exercises.length} Exercises & Animated Form GIFs`}
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </button>

                            {isExpanded && (
                              <div className="mt-4 space-y-2.5">
                                {d.exercises.map((exItem, idx) => {
                                  const meta = exercises.find((e) => e.id === exItem.exerciseId);
                                  const dispSets = isDeloadWeek
                                    ? Math.max(2, exItem.sets - 1)
                                    : exItem.sets;
                                  return (
                                    <div
                                      key={`${exItem.exerciseId}-${idx}`}
                                      onClick={() => setDemoModalExerciseId(exItem.exerciseId)}
                                      className="flex items-center justify-between p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition group"
                                    >
                                      <div className="flex items-center gap-3 min-w-0">
                                        <ExerciseGifCard
                                          exerciseId={exItem.exerciseId}
                                          customMediaUrl={meta?.localGif}
                                          size="xs"
                                          className="shrink-0"
                                        />
                                        <div className="min-w-0">
                                          <p className="text-xs font-bold text-white group-hover:text-[#C6FF00] transition truncate">
                                            {idx + 1}. {meta ? meta.name : exItem.exerciseId}
                                          </p>
                                          <p className="text-[11px] text-slate-400">
                                            {meta?.muscleGroup} · {meta?.equipment}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="text-right shrink-0 ml-2">
                                        <span className="text-xs font-mono font-bold text-[#C6FF00] tabular-nums">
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
                            type="button"
                            onClick={() => handleLaunchLift(d.dayOfWeek)}
                            className="min-h-[48px] w-full py-3.5 rounded-2xl bg-[#C6FF00] hover:opacity-90 font-extrabold text-xs text-black shadow-lg transition flex items-center justify-center gap-2"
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
              {/* Active Session Header Bar with 1-Tap Gym Run Focus Mode Toggle */}
              <div className="glass-card p-5 sm:p-6 rounded-3xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-400 flex-wrap">
                    <span className="font-bold text-[#C6FF00] uppercase">
                      {activeWorkout.dayOfWeek} Live Session
                    </span>
                    {activeWorkout.isDeloadSession && (
                      <>
                        <span>·</span>
                        <span className="text-[#00E5FF] font-bold">DELOAD (-20%)</span>
                      </>
                    )}
                    {wakeLockActive && (
                      <>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1 text-[#C6FF00]">
                          <Lock className="w-3 h-3" /> Screen Wake-Lock On
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                    {activeWorkout.splitTitle}
                  </h2>
                </div>

                <div className="flex items-center gap-2.5 flex-wrap">
                  <div className="px-3.5 py-2 rounded-2xl bg-white/5 border border-white/10 text-center">
                    <p className="text-[10px] uppercase text-slate-400 font-bold">Elapsed</p>
                    <p className="text-base font-mono font-extrabold text-white tabular-nums">
                      {Math.floor(liftElapsed / 60)}:
                      {(liftElapsed % 60).toString().padStart(2, '0')}
                    </p>
                  </div>

                  {/* 2.2 1-Tap Focus / Gym Run Mode Toggle */}
                  <button
                    type="button"
                    onClick={() => setGymRunFocusMode(!gymRunFocusMode)}
                    className={`min-h-[44px] flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold border transition ${
                      gymRunFocusMode
                        ? 'bg-[#C6FF00] text-black border-[#C6FF00]'
                        : 'bg-white/10 hover:bg-white/15 border-white/15 text-white'
                    }`}
                  >
                    {gymRunFocusMode ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4 text-[#C6FF00]" />
                    )}
                    {gymRunFocusMode ? 'Exit Focus Mode' : 'Gym Run Focus Mode'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowPlateCalc(true)}
                    className="min-h-[44px] flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-bold text-slate-200 transition"
                  >
                    <Calculator className="w-4 h-4 text-[#C6FF00]" />
                    Plates
                  </button>

                  <button
                    type="button"
                    onClick={cancelActiveWorkout}
                    className="min-h-[44px] px-3.5 py-2.5 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-xs font-bold text-rose-300 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleFinishLift}
                    className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#C6FF00] hover:opacity-90 font-extrabold text-xs text-black shadow-xl transition"
                  >
                    Finish Workout
                  </button>
                </div>
              </div>

              {/* ==================== 2.2 GYM RUN FOCUS MODE (BENCH-SIDE SWEATY HANDS VIEW) ==================== */}
              {gymRunFocusMode ? (
                (() => {
                  const currentEx =
                    activeWorkout.exercises[focusExIndex] || activeWorkout.exercises[0];
                  if (!currentEx) return null;
                  const activeSet =
                    currentEx.sets.find((s) => !s.completed) ||
                    currentEx.sets[currentEx.sets.length - 1];
                  const ghost = getGhostBenchmark(currentEx.exerciseId);

                  return (
                    <div className="glass-panel p-6 sm:p-8 rounded-3xl border-2 border-[#C6FF00]/50 space-y-6 max-w-2xl mx-auto">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-bold text-[#C6FF00]">
                          GYM RUN FOCUS · EXERCISE {focusExIndex + 1} OF{' '}
                          {activeWorkout.exercises.length}
                        </span>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            disabled={focusExIndex === 0}
                            onClick={() => setFocusExIndex(Math.max(0, focusExIndex - 1))}
                            className="min-h-[44px] px-3.5 rounded-xl bg-white/10 disabled:opacity-40 text-xs font-bold text-white"
                          >
                            ← Prev
                          </button>
                          <button
                            type="button"
                            disabled={focusExIndex >= activeWorkout.exercises.length - 1}
                            onClick={() =>
                              setFocusExIndex(
                                Math.min(activeWorkout.exercises.length - 1, focusExIndex + 1)
                              )
                            }
                            className="min-h-[44px] px-3.5 rounded-xl bg-white/10 disabled:opacity-40 text-xs font-bold text-white"
                          >
                            Next →
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-5">
                        <ExerciseGifCard
                          exerciseId={currentEx.exerciseId}
                          size="md"
                          showBadge={true}
                          onClick={() => setDemoModalExerciseId(currentEx.exerciseId)}
                        />
                        <div className="text-center sm:text-left">
                          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                            {currentEx.exerciseName}
                          </h3>
                          <p className="text-xs text-slate-400 mt-1">
                            Active Set #{activeSet?.setNumber} of {currentEx.sets.length} · Ghost
                            Target:{' '}
                            <strong className="text-[#00E5FF] font-mono">
                              {ghost.bestWeight} kg × {ghost.bestReps + 1}
                            </strong>
                          </p>
                        </div>
                      </div>

                      {activeSet && (
                        <div className="space-y-5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Giant Weight Steppers */}
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-center">
                              <span className="text-xs text-slate-400 font-bold block">
                                WEIGHT (KG)
                              </span>
                              <div className="flex items-center justify-between gap-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateSetLog(currentEx.id, activeSet.id, {
                                      weight: Math.max(0, activeSet.weight - 2.5)
                                    })
                                  }
                                  className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white/20 text-2xl font-extrabold text-white"
                                >
                                  -
                                </button>
                                <span className="text-4xl font-mono font-extrabold text-white tabular-nums">
                                  {activeSet.weight}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateSetLog(currentEx.id, activeSet.id, {
                                      weight: activeSet.weight + 2.5
                                    })
                                  }
                                  className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white/20 text-2xl font-extrabold text-white"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            {/* Giant Reps Steppers */}
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-center">
                              <span className="text-xs text-slate-400 font-bold block">REPS</span>
                              <div className="flex items-center justify-between gap-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateSetLog(currentEx.id, activeSet.id, {
                                      reps: Math.max(0, activeSet.reps - 1)
                                    })
                                  }
                                  className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white/20 text-2xl font-extrabold text-white"
                                >
                                  -
                                </button>
                                <span className="text-4xl font-mono font-extrabold text-[#C6FF00] tabular-nums">
                                  {activeSet.reps}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateSetLog(currentEx.id, activeSet.id, {
                                      reps: activeSet.reps + 1
                                    })
                                  }
                                  className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white/20 text-2xl font-extrabold text-white"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              handleToggleSetComplete(
                                currentEx.id,
                                activeSet.id,
                                activeSet.setNumber,
                                activeSet.completed,
                                activeSet.weight,
                                activeSet.reps,
                                currentEx.exerciseName,
                                currentEx.exerciseId
                              )
                            }
                            className="w-full min-h-[60px] py-4 rounded-2xl bg-[#C6FF00] text-black font-extrabold text-base shadow-2xl flex items-center justify-center gap-3 active:scale-[0.99] transition"
                          >
                            <Check className="w-6 h-6 stroke-[3]" />
                            COMPLETE SET #{activeSet.setNumber} ({activeSet.weight} KG ×{' '}
                            {activeSet.reps})
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                /* ==================== FULL ULTRA-DETAILED SET LOGGER VIEW ==================== */
                <div className="space-y-6">
                  {activeWorkout.exercises.map((exLog, exIdx) => {
                    const setupPin = exerciseSetupPins[exLog.exerciseId];
                    const groupExercises = exLog.supersetGroupId
                      ? activeWorkout.exercises.filter(
                          (e) => e.supersetGroupId === exLog.supersetGroupId
                        )
                      : [];
                    const isGrouped = groupExercises.length >= 2;
                    const groupTypeLabel =
                      groupExercises.length === 2
                        ? 'SUPERSET (2)'
                        : groupExercises.length === 3
                        ? 'TRISET (3)'
                        : groupExercises.length >= 4
                        ? `CIRCUIT (${groupExercises.length})`
                        : '';

                    const ghost = getGhostBenchmark(exLog.exerciseId);
                    const progModel: ProgressionModel =
                      progressionModels[exLog.exerciseId] || exLog.progressionModel || 'double';
                    const targetBannerText = activeWorkout.isDeloadSession
                      ? `${Math.round(ghost.bestWeight * 0.8)} kg × ${ghost.bestReps} (Deload -20%)`
                      : progModel === 'linear'
                      ? `${ghost.bestWeight + 2.5} kg × ${ghost.bestReps} (Linear +2.5kg)`
                      : `${ghost.bestWeight} kg × ${ghost.bestReps + 1} or ${ghost.bestWeight + 2.5} kg × ${ghost.bestReps} (Double Prog)`;

                    return (
                      <div
                        key={exLog.id}
                        id={`exercise-card-${exLog.id}`}
                        className={`glass-card p-5 sm:p-6 rounded-3xl space-y-4 transition ${
                          isGrouped ? 'border-2 border-[#00E5FF]/50' : ''
                        }`}
                      >
                        {/* Top Row: GIF, Title, Progression Model & Open-Source Action Buttons */}
                        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                          <div className="flex items-start sm:items-center gap-4">
                            <ExerciseGifCard
                              exerciseId={exLog.exerciseId}
                              size="sm"
                              showBadge={true}
                              onClick={() => setDemoModalExerciseId(exLog.exerciseId)}
                              className="shrink-0 shadow-xl"
                            />

                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-xs text-slate-400 flex-wrap">
                                <span className="font-mono font-bold text-[#C6FF00]">
                                  0{exIdx + 1}
                                </span>
                                <span>·</span>
                                <span className="text-slate-200 font-semibold">
                                  {exLog.muscleGroup}
                                </span>
                                {isGrouped && (
                                  <>
                                    <span>·</span>
                                    <span className="text-[#00E5FF] font-extrabold">
                                      {groupTypeLabel} AUTO-JUMP
                                    </span>
                                  </>
                                )}
                                <span>·</span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExerciseProgressionModel(
                                      exLog.exerciseId,
                                      progModel === 'double' ? 'linear' : 'double'
                                    )
                                  }
                                  className="text-[#C6FF00] hover:underline font-semibold"
                                  title="Tap to switch between Double Progression and Linear Progression"
                                >
                                  Rule: {progModel === 'double' ? 'Double Progression' : 'Linear (+2.5kg)'}
                                </button>
                              </div>
                              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                                {exLog.exerciseName}
                              </h3>
                            </div>
                          </div>

                          {/* Gym-Floor Action Toolbar: Voice, Machine Busy Defer, Smart Swap, Superset/Triset, Warmup */}
                          <div className="flex items-center gap-2 flex-wrap">
                            {/* 6.2 Hands-Free Voice-to-Set Logger */}
                            <button
                              type="button"
                              onClick={() => handleStartWebSpeech(exLog.id)}
                              className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition ${
                                voiceActiveExLogId === exLog.id
                                  ? 'bg-[#C6FF00] text-black border-[#C6FF00]'
                                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-200'
                              }`}
                              title='Say "80 kg for 10 reps RPE 8.5"'
                            >
                              <Mic className="w-3.5 h-3.5 text-[#C6FF00]" />
                              Voice Set
                            </button>

                            {/* 5.1 "Machine Busy — Defer Exercise" */}
                            <button
                              type="button"
                              onClick={() => deferActiveExercise(exLog.id)}
                              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 flex items-center gap-1.5 transition"
                              title="Move exercise to bottom of today's queue if machine is taken"
                            >
                              <ArrowDownToLine className="w-3.5 h-3.5 text-[#FFB800]" />
                              Machine Busy (Defer)
                            </button>

                            {/* 5.2 1-Tap "Equipment Occupied — Smart Swap" */}
                            <button
                              type="button"
                              onClick={() =>
                                setSmartSwapTargetLogId(
                                  smartSwapTargetLogId === exLog.id ? null : exLog.id
                                )
                              }
                              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-[#00E5FF] flex items-center gap-1.5 transition"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              Smart Swap
                            </button>

                            {/* 5.3 Supersets (2), Trisets (3) & Circuits (4+) */}
                            <button
                              type="button"
                              onClick={() => toggleSupersetOnExercise(exLog.id)}
                              className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 transition ${
                                isGrouped
                                  ? 'bg-[#00E5FF] text-black border-[#00E5FF]'
                                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                              }`}
                            >
                              <Link2 className="w-3.5 h-3.5" />
                              {isGrouped ? `${groupTypeLabel} (+Link/Unlink)` : 'Link Superset/Triset'}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleFillLastSession(exLog.id, exLog.exerciseId)}
                              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 transition"
                            >
                              Fill Last
                            </button>

                            <button
                              type="button"
                              onClick={() => handleAddWarmupSets(exLog.id)}
                              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#C6FF00]/10 hover:bg-[#C6FF00]/20 border border-[#C6FF00]/30 text-xs font-semibold text-[#C6FF00] transition"
                            >
                              + Warm-up
                            </button>

                            <button
                              type="button"
                              onClick={() => addSetToExercise(exLog.id)}
                              className="min-h-[40px] flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              Add Set
                            </button>
                          </div>
                        </div>

                        {/* 6.1 Live "Ghost Racer" Target Bar */}
                        <div className="p-3 rounded-2xl bg-black/45 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-[#FFB800] shrink-0" />
                            <span className="text-slate-300">
                              <strong className="text-white">Ghost Racer:</strong> Previous best{' '}
                              <span className="font-mono font-bold text-[#00E5FF]">
                                {ghost.bestWeight} kg × {ghost.bestReps}
                              </span>
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 font-mono font-bold text-[#C6FF00]">
                            <TrendingUp className="w-3.5 h-3.5" />
                            <span>Target to Beat: {targetBannerText}</span>
                          </div>
                        </div>

                        {/* 6.2 Hands-Free Voice-to-Set Quick Parse Bar */}
                        {voiceActiveExLogId === exLog.id && (
                          <div className="p-3.5 rounded-2xl bg-[#C6FF00]/10 border border-[#C6FF00]/40 flex flex-col sm:flex-row items-center gap-3">
                            <div className="flex items-center gap-2 text-xs font-bold text-[#C6FF00] shrink-0">
                              <Mic className="w-4 h-4" />
                              <span>
                                {isListeningSpeech
                                  ? 'Listening... Speak "80 kg for 10 reps RPE 8"'
                                  : 'Voice-to-Set Parser:'}
                              </span>
                            </div>
                            <input
                              type="text"
                              value={voiceTranscript}
                              onChange={(e) => setVoiceTranscript(e.target.value)}
                              placeholder='e.g. "82.5 kg for 10 reps RPE 8.5"'
                              className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-xs text-white font-mono"
                            />
                            <div className="flex gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  applyVoiceCommandToExercise(exLog.id, voiceTranscript)
                                }
                                className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[#C6FF00] text-black font-extrabold text-xs"
                              >
                                Fill Set
                              </button>
                              <button
                                type="button"
                                onClick={() => setVoiceActiveExLogId(null)}
                                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/10 text-slate-300 text-xs font-bold"
                              >
                                Close
                              </button>
                            </div>
                          </div>
                        )}

                        {/* 5.2 Smart Swap Drawer (3 Biomechanically Equivalent Alternatives Filtered by My Gym Equipment) */}
                        {smartSwapTargetLogId === exLog.id && (
                          <div className="p-4 rounded-2xl bg-black/60 border border-[#00E5FF]/40 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-extrabold text-[#00E5FF]">
                                Equipment Occupied? 1-Tap Smart Swap ({exLog.muscleGroup} · Filtered by My Gym)
                              </span>
                              <button
                                type="button"
                                onClick={() => setSmartSwapTargetLogId(null)}
                                className="text-xs text-slate-400 hover:text-white"
                              >
                                Close
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              {smartSwapCandidates.map((cand) => (
                                <button
                                  key={cand.id}
                                  type="button"
                                  onClick={() => {
                                    swapActiveExercise(exLog.id, cand.id);
                                    setSmartSwapTargetLogId(null);
                                  }}
                                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-[#00E5FF]/15 border border-white/10 hover:border-[#00E5FF]/40 text-left transition"
                                >
                                  <ExerciseGifCard
                                    exerciseId={cand.id}
                                    customMediaUrl={cand.localGif}
                                    size="xs"
                                    className="w-12 h-12 shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold text-white truncate">
                                      {cand.name}
                                    </p>
                                    <p className="text-[10px] text-slate-400">
                                      {cand.equipment} · Tap to Swap
                                    </p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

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
                                type="button"
                                onClick={() => {
                                  saveSetupPin(exLog.exerciseId, setupPinInput);
                                  setEditingSetupPinId(null);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-[#C6FF00] text-black font-extrabold"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between w-full">
                              <span className="text-slate-300 font-mono">
                                Setup:{' '}
                                <strong className="text-white">
                                  {setupPin || 'No setup pin saved'}
                                </strong>
                              </span>
                              <button
                                type="button"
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

                        {/* ==================== 4.1 & 4.2 ULTRA-DETAILED SET LOGGING ENGINE ==================== */}
                        <div className="space-y-2.5">
                          {exLog.sets.map((setObj) => {
                            const isDetailsOpen = Boolean(expandedSetIds[setObj.id]);
                            return (
                              <div
                                key={setObj.id}
                                className={`p-3 sm:p-4 rounded-2xl border transition ${
                                  setObj.completed
                                    ? 'bg-[#C6FF00]/10 border-[#C6FF00]/45 volt-glow'
                                    : 'bg-white/5 border-white/10'
                                }`}
                              >
                                {/* 4.1 Primary Inline Row (Always Visible, Zero Clutter, Mobile-First 44x44px Controls) */}
                                <div className="flex flex-wrap items-center justify-between gap-2.5">
                                  {/* [Set # / Type Selector] */}
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-mono font-extrabold text-white tabular-nums">
                                      #{setObj.setNumber}
                                    </span>
                                    <select
                                      value={setObj.type}
                                      onChange={(e) =>
                                        updateSetLog(exLog.id, setObj.id, {
                                          type: e.target.value as SetType
                                        })
                                      }
                                      className="min-h-[40px] bg-black/50 border border-white/15 rounded-xl px-2 py-1 text-xs font-bold text-[#C6FF00]"
                                    >
                                      <option value="W">W · Warm-up</option>
                                      <option value="N">N · Working</option>
                                      <option value="D">D · Drop Set</option>
                                      <option value="F">F · Failure</option>
                                      <option value="RP">RP · Rest-Pause</option>
                                      <option value="MYO">MYO · Myo-Reps</option>
                                      <option value="P">P · Partials</option>
                                    </select>
                                  </div>

                                  {/* [Previous Ghost] */}
                                  <div className="text-xs text-slate-400 font-mono tabular-nums">
                                    Ghost:{' '}
                                    <strong className="text-slate-200">
                                      {setObj.previousWeight
                                        ? `${setObj.previousWeight}kg × ${setObj.previousReps}`
                                        : `${ghost.bestWeight}kg × ${ghost.bestReps}`}
                                    </strong>
                                  </div>

                                  {/* [Weight (- / +)] */}
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateSetLog(exLog.id, setObj.id, {
                                          weight: Math.max(0, setObj.weight - 2.5)
                                        })
                                      }
                                      className="min-w-[40px] min-h-[40px] rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold flex items-center justify-center text-sm"
                                    >
                                      -
                                    </button>
                                    <input
                                      type="number"
                                      step="0.5"
                                      value={setObj.weight}
                                      onChange={(e) =>
                                        updateSetLog(exLog.id, setObj.id, {
                                          weight: Number(e.target.value)
                                        })
                                      }
                                      className="w-16 min-h-[40px] bg-black/50 border border-white/15 rounded-xl px-2 text-sm font-mono font-bold text-white tabular-nums text-center"
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateSetLog(exLog.id, setObj.id, {
                                          weight: setObj.weight + 2.5
                                        })
                                      }
                                      className="min-w-[40px] min-h-[40px] rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold flex items-center justify-center text-sm"
                                    >
                                      +
                                    </button>
                                  </div>

                                  {/* [Reps (- / +)] */}
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateSetLog(exLog.id, setObj.id, {
                                          reps: Math.max(0, setObj.reps - 1)
                                        })
                                      }
                                      className="min-w-[40px] min-h-[40px] rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold flex items-center justify-center text-sm"
                                    >
                                      -
                                    </button>
                                    <input
                                      type="number"
                                      value={setObj.reps}
                                      onChange={(e) =>
                                        updateSetLog(exLog.id, setObj.id, {
                                          reps: Number(e.target.value)
                                        })
                                      }
                                      className="w-14 min-h-[40px] bg-black/50 border border-white/15 rounded-xl px-2 text-sm font-mono font-bold text-white tabular-nums text-center"
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateSetLog(exLog.id, setObj.id, {
                                          reps: setObj.reps + 1
                                        })
                                      }
                                      className="min-w-[40px] min-h-[40px] rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold flex items-center justify-center text-sm"
                                    >
                                      +
                                    </button>
                                  </div>

                                  {/* [Details ⋯] & [✓ Complete] & [Delete] */}
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedSetIds((prev) => ({
                                          ...prev,
                                          [setObj.id]: !prev[setObj.id]
                                        }))
                                      }
                                      className={`min-w-[42px] min-h-[40px] px-2.5 rounded-xl border text-xs font-bold flex items-center gap-1 transition ${
                                        isDetailsOpen
                                          ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]'
                                          : 'bg-white/5 border-white/15 text-slate-300 hover:text-white'
                                      }`}
                                      title="Expand Full Set Data Drawer (RPE/RIR, Tempo, Unilateral L/R, Load Mod, Grip, Form Quality, Notes)"
                                    >
                                      <MoreHorizontal className="w-4 h-4" />
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleToggleSetComplete(
                                          exLog.id,
                                          setObj.id,
                                          setObj.setNumber,
                                          setObj.completed,
                                          setObj.weight,
                                          setObj.reps,
                                          exLog.exerciseName,
                                          exLog.exerciseId
                                        )
                                      }
                                      className={`min-w-[44px] min-h-[40px] px-3 rounded-xl flex items-center justify-center transition ${
                                        setObj.completed
                                          ? 'bg-[#C6FF00] text-black font-extrabold shadow-lg'
                                          : 'bg-white/10 text-slate-300 hover:bg-white/20'
                                      }`}
                                    >
                                      <Check className="w-4 h-4 stroke-[3]" />
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => removeSetFromExercise(exLog.id, setObj.id)}
                                      className="min-w-[36px] min-h-[40px] flex items-center justify-center text-slate-500 hover:text-rose-400 transition"
                                      title="Remove set"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </div>

                                {/* Compact summary line when collapsed if user logged custom metadata */}
                                {!isDetailsOpen &&
                                  (setObj.rpe ||
                                    setObj.tempo ||
                                    setObj.gripStance ||
                                    setObj.formQuality ||
                                    setObj.setNote) && (
                                    <div className="mt-2 pt-2 border-t border-white/5 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                                      {effortScale === 'RPE' && setObj.rpe && (
                                        <span>RPE {setObj.rpe}</span>
                                      )}
                                      {effortScale === 'RIR' && setObj.rir !== undefined && (
                                        <span>{setObj.rir} RIR</span>
                                      )}
                                      {setObj.tempo && <span>· Tempo {setObj.tempo}</span>}
                                      {setObj.sideMode === 'unilateral' && (
                                        <span>
                                          · Unilateral L:{setObj.leftReps || setObj.reps} / R:
                                          {setObj.rightReps || setObj.reps}
                                        </span>
                                      )}
                                      {setObj.loadModifier && setObj.loadModifier !== 'standard' && (
                                        <span className="capitalize">· {setObj.loadModifier}</span>
                                      )}
                                      {setObj.gripStance && <span>· {setObj.gripStance} Grip</span>}
                                      {setObj.formQuality && (
                                        <span className="text-[#C6FF00]">· {setObj.formQuality}</span>
                                      )}
                                      {setObj.setNote && (
                                        <span className="italic text-slate-300">
                                          · &ldquo;{setObj.setNote}&rdquo;
                                        </span>
                                      )}
                                    </div>
                                  )}

                                {/* 4.2 Expandable "Full Set Data" Drawer (Tap ⋯ on Any Set) */}
                                {isDetailsOpen && (
                                  <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                                    {/* Effort / Intensity Scale (RPE or RIR) */}
                                    <div className="p-3 rounded-xl bg-black/45 border border-white/10 space-y-2">
                                      <div className="flex items-center justify-between">
                                        <span className="font-bold text-slate-300">
                                          Effort ({effortScale})
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setEffortScale(effortScale === 'RPE' ? 'RIR' : 'RPE')
                                          }
                                          className="text-[10px] font-bold text-[#00E5FF]"
                                        >
                                          Switch to {effortScale === 'RPE' ? 'RIR' : 'RPE'}
                                        </button>
                                      </div>
                                      {effortScale === 'RPE' ? (
                                        <div className="flex flex-wrap gap-1">
                                          {[6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10].map((val) => (
                                            <button
                                              key={val}
                                              type="button"
                                              onClick={() =>
                                                updateSetLog(exLog.id, setObj.id, { rpe: val })
                                              }
                                              className={`px-2 py-1 rounded-lg font-mono font-bold ${
                                                setObj.rpe === val
                                                  ? 'bg-[#C6FF00] text-black'
                                                  : 'bg-white/10 text-slate-300'
                                              }`}
                                            >
                                              {val}
                                            </button>
                                          ))}
                                        </div>
                                      ) : (
                                        <div className="flex flex-wrap gap-1">
                                          {[5, 4, 3, 2, 1, 0].map((val) => (
                                            <button
                                              key={val}
                                              type="button"
                                              onClick={() =>
                                                updateSetLog(exLog.id, setObj.id, { rir: val })
                                              }
                                              className={`px-2 py-1 rounded-lg font-mono font-bold ${
                                                setObj.rir === val
                                                  ? 'bg-[#00E5FF] text-black'
                                                  : 'bg-white/10 text-slate-300'
                                              }`}
                                            >
                                              {val} RIR
                                            </button>
                                          ))}
                                        </div>
                                      )}
                                    </div>

                                    {/* Tempo (E-P-C-T) & Actual Rest Taken */}
                                    <div className="p-3 rounded-xl bg-black/45 border border-white/10 space-y-2">
                                      <div className="flex items-center justify-between">
                                        <span className="font-bold text-slate-300">
                                          Tempo (E-P-C-T) & Rest
                                        </span>
                                        <span className="text-[10px] text-slate-400">seconds</span>
                                      </div>
                                      <div className="grid grid-cols-2 gap-2">
                                        <input
                                          type="text"
                                          value={setObj.tempo || '3-0-1-0'}
                                          onChange={(e) =>
                                            updateSetLog(exLog.id, setObj.id, {
                                              tempo: e.target.value
                                            })
                                          }
                                          placeholder="3-1-1-0"
                                          className="bg-white/10 border border-white/10 rounded-lg px-2.5 py-1.5 font-mono text-white"
                                        />
                                        <div className="flex items-center gap-1 bg-white/10 border border-white/10 rounded-lg px-2.5 py-1.5">
                                          <input
                                            type="number"
                                            value={setObj.actualRestSec || 90}
                                            onChange={(e) =>
                                              updateSetLog(exLog.id, setObj.id, {
                                                actualRestSec: Number(e.target.value)
                                              })
                                            }
                                            className="w-12 bg-transparent font-mono text-white outline-none"
                                          />
                                          <span className="text-[10px] text-slate-400">s rest</span>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Unilateral L/R Mode & Load Modifier */}
                                    <div className="p-3 rounded-xl bg-black/45 border border-white/10 space-y-2">
                                      <div className="flex items-center justify-between">
                                        <span className="font-bold text-slate-300">
                                          Side & Load Mod
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateSetLog(exLog.id, setObj.id, {
                                              sideMode:
                                                setObj.sideMode === 'unilateral'
                                                  ? 'bilateral'
                                                  : 'unilateral',
                                              leftReps: setObj.leftReps || setObj.reps,
                                              rightReps: setObj.rightReps || setObj.reps
                                            })
                                          }
                                          className="text-[10px] font-bold text-[#00E5FF]"
                                        >
                                          {setObj.sideMode === 'unilateral'
                                            ? 'Unilateral (L / R)'
                                            : 'Bilateral (Both)'}
                                        </button>
                                      </div>

                                      {setObj.sideMode === 'unilateral' ? (
                                        <div className="grid grid-cols-2 gap-2">
                                          <div className="flex items-center justify-between bg-white/10 rounded-lg px-2 py-1">
                                            <span className="text-slate-400">Left:</span>
                                            <input
                                              type="number"
                                              value={setObj.leftReps ?? setObj.reps}
                                              onChange={(e) =>
                                                updateSetLog(exLog.id, setObj.id, {
                                                  leftReps: Number(e.target.value)
                                                })
                                              }
                                              className="w-10 bg-transparent font-mono text-right text-white"
                                            />
                                          </div>
                                          <div className="flex items-center justify-between bg-white/10 rounded-lg px-2 py-1">
                                            <span className="text-slate-400">Right:</span>
                                            <input
                                              type="number"
                                              value={setObj.rightReps ?? setObj.reps}
                                              onChange={(e) =>
                                                updateSetLog(exLog.id, setObj.id, {
                                                  rightReps: Number(e.target.value)
                                                })
                                              }
                                              className="w-10 bg-transparent font-mono text-right text-white"
                                            />
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="flex gap-1">
                                          {(
                                            ['standard', 'weighted', 'assisted'] as LoadModifier[]
                                          ).map((mod) => (
                                            <button
                                              key={mod}
                                              type="button"
                                              onClick={() =>
                                                updateSetLog(exLog.id, setObj.id, {
                                                  loadModifier: mod
                                                })
                                              }
                                              className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold capitalize ${
                                                (setObj.loadModifier || 'standard') === mod
                                                  ? 'bg-[#C6FF00] text-black'
                                                  : 'bg-white/10 text-slate-300'
                                              }`}
                                            >
                                              {mod}
                                            </button>
                                          ))}
                                        </div>
                                      )}
                                    </div>

                                    {/* Grip / Stance / Variation Tag */}
                                    <div className="p-3 rounded-xl bg-black/45 border border-white/10 space-y-2">
                                      <span className="font-bold text-slate-300 block">
                                        Grip / Stance Variation
                                      </span>
                                      <div className="flex flex-wrap gap-1">
                                        {[
                                          'Standard',
                                          'Wide',
                                          'Close',
                                          'Neutral',
                                          'Paused',
                                          'Slow Eccentric'
                                        ].map((grip) => (
                                          <button
                                            key={grip}
                                            type="button"
                                            onClick={() =>
                                              updateSetLog(exLog.id, setObj.id, {
                                                gripStance: grip
                                              })
                                            }
                                            className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                              (setObj.gripStance || 'Standard') === grip
                                                ? 'bg-[#00E5FF] text-black'
                                                : 'bg-white/10 text-slate-300'
                                            }`}
                                          >
                                            {grip}
                                          </button>
                                        ))}
                                      </div>
                                    </div>

                                    {/* Form & Joint Quality Check */}
                                    <div className="p-3 rounded-xl bg-black/45 border border-white/10 space-y-2">
                                      <span className="font-bold text-slate-300 block">
                                        Form & Joint Quality Check
                                      </span>
                                      <div className="flex flex-wrap gap-1">
                                        {(
                                          [
                                            'Clean',
                                            'Grind',
                                            'Form Breakdown',
                                            'Joint Tight/Pain'
                                          ] as FormQuality[]
                                        ).map((fq) => (
                                          <button
                                            key={fq}
                                            type="button"
                                            onClick={() =>
                                              updateSetLog(exLog.id, setObj.id, {
                                                formQuality: fq
                                              })
                                            }
                                            className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                              (setObj.formQuality || 'Clean') === fq
                                                ? fq === 'Joint Tight/Pain'
                                                  ? 'bg-[#FF3B5C] text-white'
                                                  : 'bg-[#C6FF00] text-black'
                                                : 'bg-white/10 text-slate-300'
                                            }`}
                                          >
                                            {fq}
                                          </button>
                                        ))}
                                      </div>
                                    </div>

                                    {/* Set Note */}
                                    <div className="p-3 rounded-xl bg-black/45 border border-white/10 space-y-2">
                                      <span className="font-bold text-slate-300 block">
                                        Individual Set Note
                                      </span>
                                      <input
                                        type="text"
                                        value={setObj.setNote || ''}
                                        onChange={(e) =>
                                          updateSetLog(exLog.id, setObj.id, {
                                            setNote: e.target.value
                                          })
                                        }
                                        placeholder="e.g. Left shoulder felt tight on rep 9"
                                        className="w-full bg-white/10 border border-white/10 rounded-lg px-2.5 py-1.5 text-white text-xs"
                                      />
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* --- CARDIO TRACKER VIEW --- */}
      {activeMode === 'cardio' && (
        <div className="glass-card p-6 sm:p-8 rounded-3xl max-w-2xl mx-auto space-y-6 text-center">
          <div className="w-16 h-16 bg-[#00E5FF]/20 border border-[#00E5FF]/30 rounded-2xl flex items-center justify-center mx-auto text-[#00E5FF]">
            <Activity className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#00E5FF]">
              VIJTRY Cardio Endurance Pillar
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              30-Minute Cardio Session
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Live telemetry with auto-wake screen lock.
            </p>
          </div>

          {!activeCardio ? (
            <div className="space-y-6 pt-4">
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    'Treadmill Walking',
                    'Outdoor Walking',
                    'Cycling',
                    'Elliptical'
                  ] as CardioModality[]
                ).map((mod) => (
                  <button
                    key={mod}
                    type="button"
                    onClick={() => startCardio(mod)}
                    className="min-h-[64px] p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition group"
                  >
                    <p className="text-xs text-slate-400 group-hover:text-[#00E5FF]">Modality</p>
                    <p className="text-sm font-bold text-white mt-1">{mod}</p>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => startCardio('Treadmill Walking')}
                className="min-h-[52px] w-full py-4 rounded-2xl bg-[#00E5FF] hover:opacity-90 font-extrabold text-black shadow-xl transition"
              >
                Start Live Cardio Timer
              </button>
            </div>
          ) : (
            <div className="space-y-6 pt-4">
              <div className="p-8 rounded-3xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 space-y-2">
                <p className="text-xs uppercase tracking-widest text-[#00E5FF] font-extrabold">
                  {activeCardio.modality}
                </p>
                <p className="text-5xl font-mono font-extrabold text-white tabular-nums">
                  {Math.floor(activeCardio.elapsedSeconds / 60)}:
                  {(activeCardio.elapsedSeconds % 60).toString().padStart(2, '0')}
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
                <button
                  type="button"
                  onClick={cancelActiveCardio}
                  className="min-h-[48px] w-1/2 py-3.5 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold transition"
                >
                  Discard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const s = finishActiveCardio();
                    if (s) confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
                  }}
                  className="min-h-[48px] w-1/2 py-3.5 rounded-2xl bg-[#00E5FF] hover:opacity-90 font-extrabold text-black shadow-lg transition"
                >
                  Finish Cardio
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Plate Calculator Modal */}
      {showPlateCalc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-md rounded-3xl glass-panel p-6 sm:p-8 space-y-6 border border-white/15">
            <h3 className="text-xl font-bold text-white">Barbell Plate Calculator</h3>
            <p className="text-xs text-slate-400">
              Calculates exact plates per side for standard 20 kg bar.
            </p>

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

                if (breakdown.length === 0)
                  return <p className="text-sm font-bold text-white">Only empty 20 kg bar</p>;

                return breakdown.map((b, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-[#C6FF00] font-bold">{b.weight} kg plate</span>
                    <span className="text-white font-mono">× {b.count}</span>
                  </div>
                ));
              })()}
            </div>

            <button
              type="button"
              onClick={() => setShowPlateCalc(false)}
              className="min-h-[48px] w-full py-3 rounded-2xl bg-[#C6FF00] font-extrabold text-black transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Full Form Coach Sheet Modal (Large Looping GIF + Realistic Human MuscleMap + Instructions) */}
      {demoModalExerciseId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel p-6 sm:p-8 space-y-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#C6FF00]">
                  {demoExerciseMeta?.muscleGroup || 'Target Muscle'} ·{' '}
                  {demoExerciseMeta?.equipment || 'Equipment'}
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-0.5">
                  {demoExerciseMeta?.name || 'Form Coach Sheet'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalExerciseId(null)}
                className="min-w-[40px] min-h-[40px] rounded-full bg-white/10 text-slate-300 hover:text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Side-by-side Large Looping GIF & Realistic Human MuscleMap */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2">
                <ExerciseGifCard
                  exerciseId={demoModalExerciseId}
                  customMediaUrl={demoExerciseMeta?.localGif}
                  size="lg"
                  showBadge={true}
                />
              </div>
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-col items-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Human Muscle Activation
                </span>
                <MuscleMap
                  primaryMuscle={demoExerciseMeta?.muscleGroup || 'Chest'}
                  secondaryMuscles={demoExerciseMeta?.secondaryMuscles || []}
                />
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-200 bg-white/5 p-5 rounded-2xl border border-white/10">
              <p className="text-[#C6FF00] font-extrabold uppercase tracking-wider mb-2">
                Step-by-Step Instructions:
              </p>
              {(
                demoExerciseMeta?.instructions || [
                  'Retract scapula and establish stable foot contact.',
                  'Control the eccentric lowering phase for 2–3 full seconds.',
                  'Drive forcefully through peak concentric contraction.'
                ]
              ).map((step, i) => (
                <p key={i} className="leading-relaxed">
                  <strong className="text-[#C6FF00]">0{i + 1}.</strong> {step}
                </p>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDemoModalExerciseId(null)}
              className="min-h-[48px] w-full py-3.5 rounded-2xl bg-[#C6FF00] font-extrabold text-black text-xs"
            >
              Got it, resume workout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
