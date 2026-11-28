import React, { useState } from 'react';
import { useFormaStore } from '../store/formaStore';
import { SetType, LoadModifier, FormQuality } from '../types/forma';
import { ExerciseGifCard } from './ExerciseGifCard';
import { MuscleMap } from './MuscleMap';
import { ViktryLogo } from './ViktryLogo';
import {
  Play,
  Check,
  MoreHorizontal,
  Timer,
  Award,
  Sparkles,
  Smartphone,
  WifiOff,
  Lock,
  BookOpen,
  Dumbbell,
  Scale,
  Activity,
  TrendingUp,
  RotateCcw
} from 'lucide-react';

export const HowToUseGuide: React.FC = () => {
  const { setActiveTab, startRestTimer } = useFormaStore();

  // Interactive "Try a Demo Set" Sandbox State (Non-saving)
  const [demoWeight, setDemoWeight] = useState(32.5);
  const [demoReps, setDemoReps] = useState(10);
  const [demoType, setDemoType] = useState<SetType>('N');
  const [demoCompleted, setDemoCompleted] = useState(false);
  const [demoExpanded, setDemoExpanded] = useState(true);
  const [demoScale, setDemoScale] = useState<'RPE' | 'RIR'>('RPE');
  const [demoRpe, setDemoRpe] = useState(8.5);
  const [demoRir, setDemoRir] = useState(1);
  const [demoTempo, setDemoTempo] = useState('3-1-1-0');
  const [demoRestSec, setDemoRestSec] = useState(90);
  const [demoSideMode, setDemoSideMode] = useState<'bilateral' | 'unilateral'>('bilateral');
  const [demoLeftReps, setDemoLeftReps] = useState(10);
  const [demoRightReps, setDemoRightReps] = useState(10);
  const [demoLoadMod, setDemoLoadMod] = useState<LoadModifier>('standard');
  const [demoGrip, setDemoGrip] = useState('Neutral');
  const [demoFormQuality, setDemoFormQuality] = useState<FormQuality>('Clean');
  const [demoNote, setDemoNote] = useState('Controlled eccentric, deep stretch at bottom');
  const [demoPrUnlocked, setDemoPrUnlocked] = useState(false);

  const ghostWeight = 30;
  const ghostReps = 10;
  const isBeatingGhost =
    demoWeight > ghostWeight || (demoWeight === ghostWeight && demoReps > ghostReps);

  const handleCompleteDemoSet = () => {
    const next = !demoCompleted;
    setDemoCompleted(next);
    if (next) {
      if ('vibrate' in navigator) navigator.vibrate([30, 50, 30]);
      if (isBeatingGhost) {
        setDemoPrUnlocked(true);
      }
    } else {
      setDemoPrUnlocked(false);
    }
  };

  const handleResetSandbox = () => {
    setDemoWeight(32.5);
    setDemoReps(10);
    setDemoType('N');
    setDemoCompleted(false);
    setDemoPrUnlocked(false);
    setDemoRpe(8.5);
    setDemoTempo('3-1-1-0');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      {/* Hero Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <ViktryLogo size="md" subtitle="Own the rep. Claim the victory." />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white pt-1">
            How to Master VIJTRY on the Gym Floor
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Built for mobile one-handed thumb speed. Zero paywalls, 19 architectural &amp; athletic themes, 139 offline-ready animated exercise GIFs, realistic human muscle maps, and an ultra-detailed set engine.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            onClick={() => setActiveTab('workout')}
            className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#C6FF00] text-black font-extrabold text-xs flex items-center gap-2 shadow-lg transition hover:opacity-90"
          >
            <Play className="w-4 h-4 fill-current" />
            Go to Workout Logger
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs border border-white/10 transition"
          >
            Explore 19-Theme Studio
          </button>
        </div>
      </div>

      {/* SECTION 3.1: QUICK START (60-SECOND WALKTHROUGH) */}
      <section className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white">01. Quick Start (60-Second Daily Loop)</h2>
          <p className="text-xs text-slate-400 mt-1">
            Follow these 6 simple steps every training day for effortless progressive overload.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              step: '01',
              title: 'Log Morning Weight',
              desc: 'On the Dashboard, tap - / + on the Daily Body Weight card right after waking up. VIJTRY computes your 7-day moving average automatically.',
              icon: <Scale className="w-5 h-5 text-[#00E5FF]" />
            },
            {
              step: '02',
              title: 'Inspect Human Muscle Map',
              desc: 'Check the Front & Back anatomical silhouette on your Dashboard or Workout Plan to see primary (#C6FF00) and secondary (#00E5FF) target muscles.',
              icon: <Dumbbell className="w-5 h-5 text-[#C6FF00]" />
            },
            {
              step: '03',
              title: 'Start Today’s Split',
              desc: 'Tap Start Workout Session. Need a machine that is taken? Use "Machine Busy — Defer" or "Smart Swap" to keep moving with zero downtime.',
              icon: <Play className="w-5 h-5 text-[#C6FF00]" />
            },
            {
              step: '04',
              title: 'Log Sets & Expand ⋯ Details',
              desc: 'Tap ✓ to finish a set in 1 second, or tap ⋯ to record RPE/RIR, Tempo (3-1-1-0), Unilateral L/R reps, Grip, and Form Quality.',
              icon: <Check className="w-5 h-5 text-[#C6FF00]" />
            },
            {
              step: '05',
              title: 'Complete 30-Min Cardio Pillar',
              desc: 'Switch to the 30-Min Cardio Tracker tab in Workout to log your daily treadmill, outdoor walk, or cycling conditioning.',
              icon: <Activity className="w-5 h-5 text-[#00E5FF]" />
            },
            {
              step: '06',
              title: 'Audit Volume Landmarks & Export',
              desc: 'Open Progress to verify each muscle sits in the 10–20 set Optimal Growth Zone, or export your Week 1–5 AI Coach Prompt from Profile.',
              icon: <TrendingUp className="w-5 h-5 text-[#FFB800]" />
            }
          ].map((item) => (
            <div
              key={item.step}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-400">STEP {item.step}</span>
                {item.icon}
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3.2: INTERACTIVE "TRY A DEMO SET" SANDBOX */}
      <section className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-[#C6FF00]/35">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">
              02. Interactive &ldquo;Try a Demo Set&rdquo; Sandbox (Safe Practice)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Test the Ghost Racer target bar, <code className="text-[#C6FF00]">- / +</code> steppers, Rest Timer chime, and the expandable <code className="text-[#C6FF00]">⋯</code> Full Set Data drawer right here—nothing in this sandbox alters your real workout logs.
            </p>
          </div>
          <button
            onClick={handleResetSandbox}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-slate-200 flex items-center gap-2 self-start sm:self-auto transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Sandbox
          </button>
        </div>

        {/* Live Ghost Racer Banner */}
        <div className="p-3.5 rounded-2xl bg-black/50 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-xs">
            <Award className="w-4 h-4 text-[#FFB800] shrink-0" />
            <span className="text-slate-300">
              <strong className="text-white">Ghost Racer Target:</strong> Best previous set was{' '}
              <span className="font-mono font-bold text-[#00E5FF]">30 kg × 10 reps</span>
            </span>
          </div>
          <span
            className={`text-xs font-mono font-bold ${
              isBeatingGhost ? 'text-[#C6FF00]' : 'text-slate-400'
            }`}
          >
            {isBeatingGhost
              ? `🔥 PR Pace! (${demoWeight} kg × ${demoReps} beats Ghost)`
              : 'Hit 30 kg × 11 or 32.5 kg × 10 for a New PR'}
          </span>
        </div>

        {demoPrUnlocked && (
          <div className="p-3.5 rounded-2xl bg-[#FFB800]/20 border border-[#FFB800]/50 flex items-center justify-between text-xs font-bold text-[#FFB800]">
            <span>🏆 SANDBOX PR DETECTED: Incline Dumbbell Press — {demoWeight} kg × {demoReps} reps!</span>
            <span>Est. 1RM: {Math.round(demoWeight * (1 + demoReps / 30))} kg</span>
          </div>
        )}

        {/* Sample Exercise Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-4">
            <ExerciseGifCard exerciseId="incline-dumbbell-press" size="sm" showBadge={true} />
            <div>
              <span className="text-xs text-[#C6FF00] font-bold">SANDBOX DEMO EXERCISE</span>
              <h3 className="text-lg font-bold text-white">Incline Dumbbell Press</h3>
              <p className="text-xs text-slate-400">Primary: Chest · Secondary: Shoulders, Triceps</p>
            </div>
          </div>

          <button
            onClick={() => startRestTimer(demoRestSec, 'Sandbox Incline DB Press')}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#00E5FF]/20 hover:bg-[#00E5FF]/30 border border-[#00E5FF]/40 text-xs font-bold text-[#00E5FF] flex items-center gap-2 transition"
          >
            <Timer className="w-4 h-4" />
            Test {demoRestSec}s Rest Timer Pill
          </button>
        </div>

        {/* 4.1 Primary Inline Set Row */}
        <div
          className={`p-4 rounded-2xl border transition ${
            demoCompleted
              ? 'bg-[#C6FF00]/10 border-[#C6FF00]/50 volt-glow'
              : 'bg-white/5 border-white/10'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Set # & Type Selector */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono font-extrabold text-white">#1</span>
              <select
                value={demoType}
                onChange={(e) => setDemoType(e.target.value as SetType)}
                className="min-h-[44px] bg-black/50 border border-white/15 rounded-xl px-2.5 text-xs font-bold text-[#C6FF00]"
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

            {/* Previous Ghost */}
            <div className="text-xs font-mono text-slate-400">
              Ghost: <strong className="text-slate-200">30kg × 10</strong>
            </div>

            {/* Weight Steppers */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setDemoWeight(Math.max(0, demoWeight - 2.5))}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-base flex items-center justify-center"
              >
                -
              </button>
              <div className="px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-center min-w-[74px]">
                <span className="text-sm font-mono font-extrabold text-white tabular-nums">
                  {demoWeight}
                </span>
                <span className="text-[10px] text-slate-400 ml-1">kg</span>
              </div>
              <button
                type="button"
                onClick={() => setDemoWeight(demoWeight + 2.5)}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-base flex items-center justify-center"
              >
                +
              </button>
            </div>

            {/* Reps Steppers */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setDemoReps(Math.max(1, demoReps - 1))}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-base flex items-center justify-center"
              >
                -
              </button>
              <div className="px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-center min-w-[68px]">
                <span className="text-sm font-mono font-extrabold text-white tabular-nums">
                  {demoReps}
                </span>
                <span className="text-[10px] text-slate-400 ml-1">reps</span>
              </div>
              <button
                type="button"
                onClick={() => setDemoReps(demoReps + 1)}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-base flex items-center justify-center"
              >
                +
              </button>
            </div>

            {/* Details ⋯ & Complete ✓ */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDemoExpanded(!demoExpanded)}
                className={`min-w-[44px] min-h-[44px] px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition ${
                  demoExpanded
                    ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]'
                    : 'bg-white/5 border-white/15 text-slate-300'
                }`}
              >
                <MoreHorizontal className="w-4 h-4" />
                <span>Details</span>
              </button>

              <button
                type="button"
                onClick={handleCompleteDemoSet}
                className={`min-w-[48px] min-h-[44px] px-4 rounded-xl font-extrabold text-xs flex items-center gap-1.5 transition ${
                  demoCompleted
                    ? 'bg-[#C6FF00] text-black shadow-lg'
                    : 'bg-white/15 text-white hover:bg-white/20'
                }`}
              >
                <Check className="w-4 h-4 stroke-[3]" />
                {demoCompleted ? 'Logged' : 'Complete'}
              </button>
            </div>
          </div>

          {/* 4.2 Expandable "Full Set Data" Drawer */}
          {demoExpanded && (
            <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {/* Effort Scale (RPE or RIR) */}
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">Effort / Intensity</span>
                  <div className="flex gap-1">
                    {(['RPE', 'RIR'] as const).map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setDemoScale(sc)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          demoScale === sc ? 'bg-[#C6FF00] text-black' : 'bg-white/10 text-slate-400'
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>
                {demoScale === 'RPE' ? (
                  <div className="flex flex-wrap gap-1.5">
                    {[7, 7.5, 8, 8.5, 9, 9.5, 10].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setDemoRpe(val)}
                        className={`px-2.5 py-1.5 rounded-lg font-mono font-bold ${
                          demoRpe === val ? 'bg-[#C6FF00] text-black' : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {[4, 3, 2, 1, 0].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setDemoRir(val)}
                        className={`px-2.5 py-1.5 rounded-lg font-mono font-bold ${
                          demoRir === val ? 'bg-[#00E5FF] text-black' : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {val} RIR
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Tempo (E-P-C-T) & Actual Rest */}
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">Tempo (E-P-C-T) & Rest</span>
                  <span className="text-[10px] text-slate-400">Ecc-Pause-Con-Top</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={demoTempo}
                    onChange={(e) => setDemoTempo(e.target.value)}
                    placeholder="3-1-1-0"
                    className="bg-white/10 border border-white/10 rounded-lg px-2.5 py-1.5 font-mono text-white"
                  />
                  <div className="flex items-center gap-1 bg-white/10 border border-white/10 rounded-lg px-2.5 py-1.5">
                    <input
                      type="number"
                      value={demoRestSec}
                      onChange={(e) => setDemoRestSec(Number(e.target.value))}
                      className="w-12 bg-transparent font-mono text-white outline-none"
                    />
                    <span className="text-[10px] text-slate-400">sec rest</span>
                  </div>
                </div>
              </div>

              {/* Unilateral L/R & Load Modifier */}
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">Unilateral & Load Mod</span>
                  <button
                    type="button"
                    onClick={() =>
                      setDemoSideMode(demoSideMode === 'bilateral' ? 'unilateral' : 'bilateral')
                    }
                    className="text-[10px] font-bold text-[#00E5FF]"
                  >
                    {demoSideMode === 'bilateral' ? 'Bilateral (Both)' : 'Unilateral (L / R)'}
                  </button>
                </div>
                {demoSideMode === 'unilateral' ? (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center justify-between bg-white/10 rounded-lg px-2.5 py-1">
                      <span className="text-slate-400">L Reps:</span>
                      <input
                        type="number"
                        value={demoLeftReps}
                        onChange={(e) => setDemoLeftReps(Number(e.target.value))}
                        className="w-10 bg-transparent font-mono text-right text-white"
                      />
                    </div>
                    <div className="flex items-center justify-between bg-white/10 rounded-lg px-2.5 py-1">
                      <span className="text-slate-400">R Reps:</span>
                      <input
                        type="number"
                        value={demoRightReps}
                        onChange={(e) => setDemoRightReps(Number(e.target.value))}
                        className="w-10 bg-transparent font-mono text-right text-white"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-1.5">
                    {(['standard', 'weighted', 'assisted'] as LoadModifier[]).map((mod) => (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => setDemoLoadMod(mod)}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold capitalize ${
                          demoLoadMod === mod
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

              {/* Grip / Stance Variation */}
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <span className="font-bold text-slate-300 block">Grip / Stance Variation</span>
                <div className="flex flex-wrap gap-1.5">
                  {['Standard', 'Wide', 'Close', 'Neutral', 'Paused', 'Slow Eccentric'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setDemoGrip(g)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                        demoGrip === g ? 'bg-[#00E5FF] text-black' : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form & Joint Quality Check */}
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <span className="font-bold text-slate-300 block">Form & Joint Quality</span>
                <div className="flex flex-wrap gap-1.5">
                  {(['Clean', 'Grind', 'Form Breakdown', 'Joint Tight/Pain'] as FormQuality[]).map(
                    (fq) => (
                      <button
                        key={fq}
                        type="button"
                        onClick={() => setDemoFormQuality(fq)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                          demoFormQuality === fq
                            ? fq === 'Joint Tight/Pain'
                              ? 'bg-[#FF3B5C] text-white'
                              : 'bg-[#C6FF00] text-black'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {fq}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Individual Set Note */}
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <span className="font-bold text-slate-300 block">Set Note (Exported to AI Coach)</span>
                <input
                  type="text"
                  value={demoNote}
                  onChange={(e) => setDemoNote(e.target.value)}
                  className="w-full bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3.3: TRAINING GLOSSARY (PLAIN ENGLISH) */}
      <section className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white">03. VIJTRY Training Glossary (Plain English)</h2>
          <p className="text-xs text-slate-400 mt-1">
            Every scientific hypertrophy term decoded clearly so you can train with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              term: 'RPE vs. RIR (Effort Scale)',
              detail:
                'RPE (Rate of Perceived Exertion 6–10) and RIR (Reps in Reserve 4–0) measure how close you trained to failure. RPE 9 = 1 Rep in Reserve (1 RIR). Toggle your preferred scale in Profile.'
            },
            {
              term: 'Set Types (W, N, D, F, RP, MYO, P)',
              detail:
                'W = Warm-up (excluded from weekly hypertrophy volume landmarks), N = Normal Working Set, D = Drop Set, F = Taken to Failure, RP = Rest-Pause (15s breath then extra reps), MYO = Myo-Reps, P = Lengthened Partials.'
            },
            {
              term: 'Tempo (3-1-1-0)',
              detail:
                'Four digits representing seconds spent in each phase: 3s Eccentric lowering, 1s stretched Pause at bottom, 1s explosive Concentric lift, 0s pause at top.'
            },
            {
              term: 'Estimated 1RM (Epley Formula)',
              detail:
                'Calculated as Weight × (1 + Reps / 30). Lets you compare whether 80 kg × 10 (Est. 1RM 107 kg) is stronger than 85 kg × 7 (Est. 1RM 105 kg).'
            },
            {
              term: 'Weekly Muscle Volume Landmarks',
              detail:
                'Sports science shows 10–20 hard working sets per muscle group per week is the Optimal Growth Zone (#C6FF00). Below 8 sets is Maintenance/MEV; above 22 sets risks High Fatigue (#FF3B5C).'
            },
            {
              term: 'Deload Week (-20% Load / -1 Set)',
              detail:
                'Every 4–6 weeks, activate 1-Tap Deload Mode in Workout Plan to drop target loads by 20% and trim 1 set—dissipating joint and CNS fatigue while keeping your streak intact.'
            }
          ].map((g) => (
            <div key={g.term} className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h3 className="text-sm font-bold text-[#C6FF00]">{g.term}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{g.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3.4 & 3.5: AI COACH EXPORTER + ANDROID APP & OFFLINE GYM GUIDE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="glass-card p-6 sm:p-8 rounded-3xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C6FF00]/20 flex items-center justify-center text-[#C6FF00]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">04. Using the Week 1–5 AI Coach Exporter</h2>
              <p className="text-xs text-slate-400">100% Free Unlimited Prompt & Markdown Exports</p>
            </div>
          </div>

          <ol className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
            <li>
              <strong className="text-white">1. Open Profile → AI Coach Exporter:</strong> Choose your desired timeframe (<code className="text-[#C6FF00]">This Week</code>, <code className="text-[#C6FF00]">Last 2 Weeks</code>, <code className="text-[#C6FF00]">Week 1 to Week 5</code>, or <code className="text-[#C6FF00]">All Time</code>).
            </li>
            <li>
              <strong className="text-white">2. Full Set Details Included Automatically:</strong> Your exported prompt packages Weekly Sets per Muscle Group, Top-Set 1RM progression, RPE/RIR, Tempo, Unilateral L/R balances, and Post-Workout Pump & Joint Comfort ratings.
            </li>
            <li>
              <strong className="text-white">3. Copy or Download .md:</strong> Tap <strong className="text-[#C6FF00]">Copy AI Coach Prompt</strong> to paste into ChatGPT, Claude, or Gemini—or tap <strong className="text-[#00E5FF]">Open AI Coach</strong> in Profile to run instant in-app Gemini analysis.
            </li>
          </ol>
        </section>

        <section className="glass-card p-6 sm:p-8 rounded-3xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00E5FF]/20 flex items-center justify-center text-[#00E5FF]">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">05. Android App & Offline Gym Guide</h2>
              <p className="text-xs text-slate-400">Built primarily for one-handed phone use on the gym floor</p>
            </div>
          </div>

          <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
            <li className="flex items-start gap-2">
              <Smartphone className="w-4 h-4 text-[#C6FF00] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Install to Android Home Screen:</strong> Tap the <strong className="text-[#C6FF00]">Install App</strong> button in the top bar (or Chrome Menu → <em>Add to Home Screen</em>) for a full-screen native APK/PWA experience.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Lock className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Auto Screen Wake-Lock & Focus Mode:</strong> Starting any workout or cardio timer activates Screen Wake-Lock so your phone never dims mid-set. Tap <strong className="text-[#C6FF00]">Gym Run Focus Mode</strong> for extra-large bench-side controls.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <WifiOff className="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">100% Offline Basement-Gym Persistence:</strong> All 139 exercise GIFs, sets, weights, and measurements persist locally and sync seamlessly when signal returns.
              </span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
};
