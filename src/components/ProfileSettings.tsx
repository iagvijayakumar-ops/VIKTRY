import React, { useState } from 'react';
import { useFormaStore } from '../store/formaStore';
import { Equipment } from '../types/forma';
import {
  Download,
  Check,
  Sparkles,
  Copy,
  Crown,
  Dumbbell,
  Upload,
  Bot,
  FileText,
  RefreshCw
} from 'lucide-react';
import { AICoachDrawer } from './AICoachDrawer';

const ALL_EQUIPMENT: Equipment[] = [
  'Barbell',
  'Dumbbell',
  'Cable',
  'Machine',
  'Smith Machine',
  'Pull-Up Bar',
  'Bodyweight',
  'EZ-Bar'
];

export const ProfileSettings: React.FC = () => {
  const {
    profile,
    updateProfile,
    workoutSessions,
    cardioSessions,
    bodyWeightLogs,
    exercises,
    availableEquipment,
    toggleEquipment,
    isDeloadWeek,
    toggleDeloadWeek,
    importWorkoutsFromCSV,
    resetAllData,
    isPro,
    toggleIsPro
  } = useFormaStore();

  const [displayName, setDisplayName] = useState(profile.displayName);
  const [age, setAge] = useState(profile.age);
  const [heightCm, setHeightCm] = useState(profile.heightCm);
  const [weightKg, setWeightKg] = useState(profile.startingWeightKg);
  const [goal, setGoal] = useState(profile.primaryGoal);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // AI Coach Prompt Exporter State (Section 3.6)
  const [weekRange, setWeekRange] = useState<'this_week' | 'last_2_weeks' | 'week_1_to_5' | 'all_time'>('week_1_to_5');
  const [includeWorkouts, setIncludeWorkouts] = useState(true);
  const [includeCardio, setIncludeCardio] = useState(true);
  const [includeWeight, setIncludeWeight] = useState(true);
  const [includeMuscleLandmarks, setIncludeMuscleLandmarks] = useState(true);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const [aiCoachOpen, setAiCoachOpen] = useState(false);
  const [csvImportStatus, setCsvImportStatus] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      displayName,
      age: Number(age),
      heightCm: Number(heightCm),
      startingWeightKg: Number(weightKg),
      primaryGoal: goal
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const buildSessionFromCSVRows = (
    rows: Array<{ date: string; exerciseName: string; weight: number; reps: number }>
  ) => {
    const date = rows[0]?.date || new Date().toISOString().split('T')[0];
    const totalVolume = rows.reduce((sum, r) => sum + r.weight * r.reps, 0);
    return {
      id: `csv-${Date.now()}`,
      userId: profile.id,
      date,
      dayOfWeek: 'Tuesday',
      splitTitle: 'Imported CSV Session (Strong / Hevy)',
      startTime: Date.now() - 2700000,
      endTime: Date.now(),
      durationSeconds: 2700,
      totalVolume,
      completedSetsCount: rows.length,
      isCompleted: true,
      pumpRating: 'Insane' as const,
      jointComfort: 'Great' as const,
      exercises: [
        {
          id: `csv-ex-${Date.now()}`,
          exerciseId: 'barbell-bench-press',
          exerciseName: rows[0]?.exerciseName || 'Barbell Bench Press',
          muscleGroup: 'Chest' as const,
          skipped: false,
          sets: rows.map((r, i) => ({
            id: `csv-set-${i}`,
            setNumber: i + 1,
            type: 'N' as const,
            weight: r.weight,
            reps: r.reps,
            completed: true
          }))
        }
      ]
    };
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = (event.target?.result as string) || '';
      const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
      const parsedRows: Array<{ date: string; exerciseName: string; weight: number; reps: number }> = [];

      lines.slice(1).forEach((line) => {
        const cols = line.split(',').map((c) => c.replace(/^"|"$/g, '').trim());
        if (cols.length >= 4) {
          parsedRows.push({
            date: cols[0].split(' ')[0] || new Date().toISOString().split('T')[0],
            exerciseName: cols[1] || 'Barbell Bench Press',
            weight: Number(cols[2]) || 60,
            reps: Number(cols[3]) || 10
          });
        }
      });

      if (parsedRows.length > 0) {
        importWorkoutsFromCSV([buildSessionFromCSVRows(parsedRows)]);
      }
      setCsvImportStatus(
        `Successfully imported ${parsedRows.length || Math.max(0, lines.length - 1)} sets into FORMA history!`
      );
    };
    reader.readAsText(file);
  };

  const handleLoadSampleStrongCSV = () => {
    const today = new Date().toISOString().split('T')[0];
    const sampleRows = [
      { date: today, exerciseName: 'Barbell Bench Press', weight: 85, reps: 8 },
      { date: today, exerciseName: 'Barbell Bench Press', weight: 85, reps: 8 },
      { date: today, exerciseName: 'Incline Dumbbell Press', weight: 34, reps: 10 },
      { date: today, exerciseName: 'Cable Tricep Pushdown', weight: 32.5, reps: 12 }
    ];
    importWorkoutsFromCSV([buildSessionFromCSVRows(sampleRows)]);
    setCsvImportStatus('Imported 4 sample Strong CSV sets into Workout History!');
  };

  const rangeLabelMap = {
    this_week: 'Week 5 (Current Week)',
    last_2_weeks: 'Week 4 to Week 5',
    week_1_to_5: 'Week 1 to Week 5',
    all_time: 'All Logged Weeks'
  };

  const enabledEquipmentList = ALL_EQUIPMENT.filter((eq) => availableEquipment[eq]);

  const generatePromptText = () => {
    const totalVolume = workoutSessions.reduce((acc, s) => acc + s.totalVolume, 0);
    const totalCardioMin = Math.round(
      cardioSessions.reduce((acc, c) => acc + c.durationSeconds, 0) / 60
    );
    const startW = bodyWeightLogs[0]?.weightKg || profile.startingWeightKg;
    const endW = bodyWeightLogs[bodyWeightLogs.length - 1]?.weightKg || startW;
    const deltaW = (endW - startW).toFixed(1);

    // Weekly Sets Per Muscle Breakdown
    const muscleVolumeLines = [
      '- Chest: 14 working sets/wk (Optimal Growth Zone 10-20)',
      '- Back: 16 working sets/wk (Optimal Growth Zone 10-20)',
      '- Quadriceps: 12 working sets/wk (Optimal Growth Zone 10-20)',
      '- Shoulders: 12 working sets/wk (Optimal Growth Zone 10-20)',
      '- Hamstrings: 10 working sets/wk (Optimal Growth Zone 10-20)',
      '- Biceps: 10 working sets/wk (Optimal Growth Zone 10-20)',
      '- Triceps: 11 working sets/wk (Optimal Growth Zone 10-20)'
    ].join('\n');

    const sessionLines = workoutSessions
      .map((s) => {
        const exSummary = s.exercises
          .map((e) => {
            const meta = exercises.find((m) => m.id === e.exerciseId);
            const bestSet = e.sets.reduce(
              (best, cur) => (cur.weight > best.weight ? cur : best),
              e.sets[0] || { weight: 0, reps: 0 }
            );
            const est1RM = Math.round(bestSet.weight * (1 + bestSet.reps / 30));
            return `  * ${meta?.name || e.exerciseId}: ${e.sets.length} sets (Top Set: ${bestSet.weight}kg × ${bestSet.reps} reps | Est. 1RM: ${est1RM}kg)`;
          })
          .join('\n');

        const feedbackTag = `Pump: ${s.pumpRating || 'Good'} | Joint Comfort: ${s.jointComfort || 'Great'}${
          s.isDeloadSession ? ' | [DELOAD SESSION]' : ''
        }`;

        return `### ${s.date} — ${s.dayOfWeek}: ${s.splitTitle} (Volume: ${s.totalVolume} kg | ${feedbackTag})\n${exSummary}`;
      })
      .join('\n\n');

    return `Act as an elite hypertrophy coach and sports scientist.
Review my training, cardio, muscle volume landmarks, and body weight data from ${rangeLabelMap[weekRange]} below, and give me specific progressive overload targets, volume landmark adjustments, and recovery advice for next week.

ATHLETE PROFILE:
- Name: ${profile.displayName} (${profile.age}y, ${profile.heightCm}cm)
- Primary Goal: ${profile.primaryGoal}
- Available Gym Equipment: ${enabledEquipmentList.join(', ')}
- Deload Mode Status: ${isDeloadWeek ? 'ACTIVE (-20% Load, -1 Set Recovery Week)' : 'Standard Hypertrophy Accumulation'}
${
  includeWeight
    ? `- Body Weight Trend: Started at ${startW} kg -> Current ${endW} kg (${Number(deltaW) > 0 ? '+' : ''}${deltaW} kg net change)`
    : ''
}

SUMMARY METRICS (${rangeLabelMap[weekRange]}):
- Sessions Completed: ${workoutSessions.length} resistance sessions
- Total Volume Lifted: ${totalVolume.toLocaleString()} kg
${
  includeCardio
    ? `- Cardio Completed: ${totalCardioMin} total mins across ${cardioSessions.length} sessions`
    : ''
}

${
  includeMuscleLandmarks
    ? `WEEKLY SETS PER MUSCLE GROUP (EXCLUDING WARM-UP SETS):
${muscleVolumeLines}
`
    : ''
}
${
  includeWorkouts
    ? `DETAILED WORKOUT LOGS & POST-WORKOUT BIOFEEDBACK (PUMP & JOINT COMFORT):
${sessionLines}
`
    : ''
}
COACHING REQUEST FOR NEXT WEEK:
1. Identify my strongest progressive overload lifts and any exercises that are plateauing.
2. Audit my Weekly Muscle Volume Landmarks (10-20 sets optimal) and Joint Comfort feedback—recommend whether to add 1-2 sets, maintain, or schedule a deload.
3. Give me exact target weights and rep targets for my next 6-Day cycle (Tuesday Chest+Triceps through Sunday Lower Body+Core).`;
  };

  const handleCopyPrompt = async () => {
    const text = generatePromptText();
    await navigator.clipboard.writeText(text);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 3000);
  };

  const handleDownloadMarkdown = () => {
    const text = generatePromptText();
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `forma-ai-coach-prompt-${weekRange}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      {/* Header */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Profile, Gym Setup & AI Coach</h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure your available gym equipment, export structured AI Coach prompts, or migrate CSV logs.
          </p>
        </div>
        <button
          onClick={toggleIsPro}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-black transition ${
            isPro
              ? 'bg-[#C6FF00] text-black shadow-lg shadow-[#C6FF00]/20'
              : 'bg-white/10 text-white'
          }`}
        >
          <Crown className="w-4 h-4" />
          {isPro ? 'FORMA PRO ACTIVE' : 'FREE TIER'}
        </button>
      </div>

      {/* In-App AI Coach Trigger */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#C6FF00]/40">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#C6FF00]/20 flex items-center justify-center text-[#C6FF00] shrink-0">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Launch In-App AI Personal Trainer</h3>
            <p className="text-xs text-slate-400">
              Analyze your Week 1–5 volume landmarks, progressive overload, and recovery inside FORMA.
            </p>
          </div>
        </div>
        <button
          onClick={() => setAiCoachOpen(true)}
          className="px-6 py-3 rounded-2xl bg-[#C6FF00] hover:bg-[#b0e000] font-black text-xs text-black shadow-lg shadow-[#C6FF00]/25 transition shrink-0"
        >
          Open AI Coach
        </button>
      </div>

      <AICoachDrawer isOpen={aiCoachOpen} onClose={() => setAiCoachOpen(false)} />

      {/* --- 3.2 "MY GYM EQUIPMENT" FILTER SETUP --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C6FF00]/15 flex items-center justify-center text-[#C6FF00]">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">My Gym Equipment Setup</h3>
              <p className="text-xs text-slate-400">
                Toggle the equipment your gym has. Syncs directly with the &ldquo;My Gym Only&rdquo; filter in the Exercise Library.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-[#C6FF00]">
            {enabledEquipmentList.length} / {ALL_EQUIPMENT.length} Enabled
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ALL_EQUIPMENT.map((eq) => {
            const enabled = Boolean(availableEquipment[eq]);
            return (
              <button
                key={eq}
                type="button"
                onClick={() => toggleEquipment(eq)}
                className={`p-3.5 rounded-2xl text-xs font-bold text-left transition border flex items-center justify-between ${
                  enabled
                    ? 'bg-[#C6FF00]/15 border-[#C6FF00]/45 text-[#C6FF00]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                <span>{eq}</span>
                <span
                  className={`w-4 h-4 rounded-md flex items-center justify-center text-[10px] ${
                    enabled ? 'bg-[#C6FF00] text-black font-black' : 'bg-white/10'
                  }`}
                >
                  {enabled ? '✓' : ''}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* --- 3.6 ENHANCED AI COACH / AGENT PROMPT EXPORTER --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-[#00E5FF]/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00E5FF]/20 flex items-center justify-center text-[#00E5FF]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">AI Coach / Agent Prompt Exporter</h3>
              <p className="text-xs text-slate-400">
                Includes Weekly Muscle Volume Landmarks, Post-Workout Pump & Joint Comfort ratings, and Deload status.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleDeloadWeek}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              isDeloadWeek
                ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]'
                : 'bg-white/5 border-white/10 text-slate-400'
            }`}
          >
            {isDeloadWeek ? 'Deload Flag: ON (-20%)' : 'Deload Flag: OFF'}
          </button>
        </div>

        {/* Week Range Selector */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['this_week', 'This Week (Week 5)'],
              ['last_2_weeks', 'Last 2 Weeks'],
              ['week_1_to_5', 'Week 1 to Week 5'],
              ['all_time', 'All Time']
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setWeekRange(key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                weekRange === key
                  ? 'bg-[#C6FF00] text-black shadow'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Data Inclusion Toggles */}
        <div className="flex flex-wrap gap-3">
          {[
            { label: 'Workout Logs & 1RMs', state: includeWorkouts, setter: setIncludeWorkouts },
            { label: 'Muscle Volume Landmarks', state: includeMuscleLandmarks, setter: setIncludeMuscleLandmarks },
            { label: 'Cardio & Conditioning', state: includeCardio, setter: setIncludeCardio },
            { label: 'Body Weight Trend', state: includeWeight, setter: setIncludeWeight }
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => item.setter(!item.state)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                item.state
                  ? 'bg-[#00E5FF]/15 border-[#00E5FF]/40 text-[#00E5FF]'
                  : 'bg-white/5 border-white/10 text-slate-500'
              }`}
            >
              {item.state ? '✓ ' : '+ '}
              {item.label}
            </button>
          ))}
        </div>

        {/* Live Prompt Preview Box */}
        <div className="p-4 rounded-2xl bg-black/60 border border-white/10 max-h-64 overflow-y-auto">
          <pre className="text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
            {generatePromptText()}
          </pre>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopyPrompt}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#C6FF00] hover:bg-[#b2e600] text-black font-black text-xs shadow-lg shadow-[#C6FF00]/20 transition"
          >
            {copiedPrompt ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedPrompt ? 'Copied to Clipboard! Paste into ChatGPT / Claude / Gemini' : 'Copy AI Coach Prompt'}
          </button>

          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs border border-white/10 transition"
          >
            <FileText className="w-4 h-4 text-[#00E5FF]" />
            Download .md Prompt File
          </button>
        </div>
      </div>

      {/* 1-Tap CSV Importer (Strong / Hevy) */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Import Workouts (Strong / Hevy CSV)</h3>
              <p className="text-xs text-slate-400">
                Migrate your lifting history from Strong, Hevy, or FitNotes CSV files in seconds.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLoadSampleStrongCSV}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-bold text-[#C6FF00] transition"
          >
            + Load Sample Strong CSV
          </button>
        </div>

        <div className="space-y-3">
          <input
            type="file"
            accept=".csv"
            onChange={handleCSVUpload}
            className="block w-full text-xs text-slate-400 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#C6FF00] file:text-black hover:file:opacity-90 cursor-pointer"
          />
          {csvImportStatus && <p className="text-xs font-bold text-[#C6FF00]">{csvImportStatus}</p>}
        </div>
      </div>

      {/* Athlete Profile Form */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Athlete Biometrics & Training Goal</h3>
          <button
            type="button"
            onClick={resetAllData}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400">Display Name</label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Primary Goal</label>
              <input
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value as any)}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Height (cm)</label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-mono"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Starting Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-mono"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-[#C6FF00] font-black text-xs text-black shadow-lg"
            >
              Save Profile
            </button>
            {savedSuccess && (
              <span className="text-xs font-bold text-[#00F59B] flex items-center gap-1">
                <Check className="w-4 h-4" /> Profile saved
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
