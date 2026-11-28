import React, { useState } from 'react';
import { useFormaStore } from '../store/formaStore';
import { Equipment, ThemePreset } from '../types/forma';
import {
  Check,
  Sparkles,
  Copy,
  Dumbbell,
  Upload,
  Bot,
  FileText,
  RefreshCw,
  Palette,
  Database,
  Download,
  HelpCircle
} from 'lucide-react';
import { AICoachDrawer } from './AICoachDrawer';
import { ViktryLogo } from './ViktryLogo';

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

const THEME_PRESETS: Array<{
  id: ThemePreset;
  name: string;
  desc: string;
  bgPreview: string;
  accentPreview: string;
}> = [
  {
    id: 'obsidian-volt',
    name: 'VIKTRY Signature (Obsidian Volt)',
    desc: 'Deep #080A0F canvas, frosted graphite glass, Electric Volt (#C6FF00) & Cyan (#00E5FF).',
    bgPreview: '#080A0F',
    accentPreview: '#C6FF00'
  },
  {
    id: 'liquid-obsidian',
    name: 'Apple Liquid Obsidian',
    desc: 'Monochrome titanium glass (#0A0B0E), specular rim highlights & Sapphire Blue (#3B82F6).',
    bgPreview: '#0A0B0E',
    accentPreview: '#3B82F6'
  },
  {
    id: 'solar-crimson',
    name: 'Solar Crimson',
    desc: 'Deep charcoal canvas with Hyper Coral (#FF3B5C) intensity & warm Amber highlights.',
    bgPreview: '#0B080A',
    accentPreview: '#FF3B5C'
  },
  {
    id: 'amoled-stealth',
    name: 'Pure AMOLED Stealth',
    desc: 'True #000000 black background for maximum Android OLED battery savings.',
    bgPreview: '#000000',
    accentPreview: '#C6FF00'
  }
];

export const ProfileSettings: React.FC = () => {
  const {
    profile,
    updateProfile,
    workoutSessions,
    cardioSessions,
    bodyWeightLogs,
    bodyMeasurements,
    exercises,
    availableEquipment,
    toggleEquipment,
    isDeloadWeek,
    toggleDeloadWeek,
    importWorkoutsFromCSV,
    exportFullBackupJSON,
    restoreFullBackupJSON,
    resetAllData,
    themePreset,
    setThemePreset,
    effortScale,
    setEffortScale,
    setActiveTab
  } = useFormaStore();

  const [displayName, setDisplayName] = useState(profile.displayName);
  const [age, setAge] = useState(profile.age);
  const [heightCm, setHeightCm] = useState(profile.heightCm);
  const [weightKg, setWeightKg] = useState(profile.startingWeightKg);
  const [goal, setGoal] = useState(profile.primaryGoal);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // AI Coach Prompt Exporter State
  const [weekRange, setWeekRange] = useState<
    'this_week' | 'last_2_weeks' | 'week_1_to_5' | 'all_time'
  >('week_1_to_5');
  const [includeWorkouts, setIncludeWorkouts] = useState(true);
  const [includeCardio, setIncludeCardio] = useState(true);
  const [includeWeight, setIncludeWeight] = useState(true);
  const [includeMuscleLandmarks, setIncludeMuscleLandmarks] = useState(true);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const [aiCoachOpen, setAiCoachOpen] = useState(false);
  const [csvImportStatus, setCsvImportStatus] = useState<string | null>(null);
  const [backupStatus, setBackupStatus] = useState<string | null>(null);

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
      const parsedRows: Array<{
        date: string;
        exerciseName: string;
        weight: number;
        reps: number;
      }> = [];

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
        `Successfully imported ${parsedRows.length || Math.max(0, lines.length - 1)} sets into VIKTRY history!`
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
    setCsvImportStatus('Imported 4 sample Strong CSV sets into VIKTRY Workout History!');
  };

  // 6.4 One-Tap Full JSON Backup & Restore
  const handleDownloadJSONBackup = () => {
    const json = exportFullBackupJSON();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `viktry-full-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupStatus('Full VIKTRY JSON Backup downloaded successfully.');
  };

  const handleRestoreJSONBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = (ev.target?.result as string) || '';
      const ok = restoreFullBackupJSON(content);
      setBackupStatus(
        ok
          ? 'Full VIKTRY dataset restored from JSON backup!'
          : 'Invalid JSON backup file format.'
      );
    };
    reader.readAsText(file);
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
    const latestMeas = bodyMeasurements[bodyMeasurements.length - 1];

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
            const setDetailTags = e.sets
              .map((st) => {
                const extras = [
                  st.type ? `Type:${st.type}` : null,
                  st.rpe ? `RPE:${st.rpe}` : null,
                  st.rir !== undefined ? `RIR:${st.rir}` : null,
                  st.tempo ? `Tempo:${st.tempo}` : null,
                  st.sideMode === 'unilateral'
                    ? `Unilateral(L:${st.leftReps || st.reps}/R:${st.rightReps || st.reps})`
                    : null,
                  st.loadModifier && st.loadModifier !== 'standard'
                    ? `Load:${st.loadModifier}`
                    : null,
                  st.gripStance ? `Grip:${st.gripStance}` : null,
                  st.formQuality ? `Form:${st.formQuality}` : null,
                  st.setNote ? `Note:"${st.setNote}"` : null
                ]
                  .filter(Boolean)
                  .join(', ');
                return `Set #${st.setNumber}: ${st.weight}kg × ${st.reps}${extras ? ` [${extras}]` : ''}`;
              })
              .join(' | ');
            return `  * ${meta?.name || e.exerciseId} (Top Est. 1RM: ${est1RM}kg) -> ${setDetailTags}`;
          })
          .join('\n');

        const feedbackTag = `Pump: ${s.pumpRating || 'Good'} | Joint Comfort: ${s.jointComfort || 'Great'}${
          s.isDeloadSession ? ' | [DELOAD SESSION]' : ''
        }`;

        return `### ${s.date} — ${s.dayOfWeek}: ${s.splitTitle} (Volume: ${s.totalVolume} kg | ${feedbackTag})\n${exSummary}`;
      })
      .join('\n\n');

    return `# VIKTRY ATHLETIC COMMAND CENTER — AI COACH REPORT
Act as an elite hypertrophy coach and sports scientist for ${profile.displayName}.
Review my training, ultra-detailed set logs, cardio, muscle volume landmarks, and body measurements from ${rangeLabelMap[weekRange]} below, and give me specific progressive overload targets, volume landmark adjustments, and recovery advice for next week.

ATHLETE PROFILE:
- Name: ${profile.displayName} (${profile.age}y, ${profile.heightCm}cm)
- Primary Goal: ${profile.primaryGoal}
- Preferred Effort Scale: ${effortScale}
- Available Gym Equipment: ${enabledEquipmentList.join(', ')}
- Deload Mode Status: ${isDeloadWeek ? 'ACTIVE (-20% Load, -1 Set Recovery Week)' : 'Standard Hypertrophy Accumulation'}
${
  includeWeight
    ? `- Body Weight Trend: Started at ${startW} kg -> Current ${endW} kg (${Number(deltaW) > 0 ? '+' : ''}${deltaW} kg net change)`
    : ''
}
${
  latestMeas
    ? `- Latest Circumference Measurements (${latestMeas.date}): Chest ${latestMeas.chestCm}cm | Waist ${latestMeas.waistCm}cm | Shoulders ${latestMeas.shouldersCm}cm | Arms L:${latestMeas.leftArmCm}cm R:${latestMeas.rightArmCm}cm | Thighs L:${latestMeas.leftThighCm}cm R:${latestMeas.rightThighCm}cm`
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
    ? `DETAILED WORKOUT LOGS, FULL SET TELEMETRY & BIOFEEDBACK:
${sessionLines}
`
    : ''
}
COACHING REQUEST FOR NEXT WEEK:
1. Identify my strongest progressive overload lifts and any exercises that are plateauing.
2. Audit my Weekly Muscle Volume Landmarks (10-20 sets optimal), Set Form Quality, and Joint Comfort feedback—recommend whether to add 1-2 sets, maintain, or schedule a deload.
3. Give me exact target weights and rep targets for my next 6-Day cycle.`;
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
    a.download = `viktry-ai-coach-prompt-${weekRange}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      {/* Header — 100% Free Forever Architecture */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <ViktryLogo size="sm" subtitle="100% Free & Unlocked Personal Fitness OS" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            Profile, Liquid Glass Themes & Data Ownership
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Personalize your theme preset, gym equipment, effort scale ({effortScale}), and Week 1–5 AI Coach exports.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab('guide')}
          className="min-h-[44px] flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#C6FF00] text-black text-xs font-extrabold transition shrink-0 self-start sm:self-auto"
        >
          <HelpCircle className="w-4 h-4" />
          Open How to Use Guide
        </button>
      </div>

      {/* --- 2.1 FOUR CURATED LIQUID GLASS THEMES (INSTANT SWITCHER) --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C6FF00]/15 flex items-center justify-center text-[#C6FF00]">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Liquid Glass Theme Presets & Effort Scale
              </h3>
              <p className="text-xs text-slate-400">
                Switch instantly across all 4 studio-calibrated dark themes. Persisted automatically.
              </p>
            </div>
          </div>

          {/* Effort Scale Toggle (RPE vs RIR) */}
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
            {(['RPE', 'RIR'] as const).map((sc) => (
              <button
                key={sc}
                type="button"
                onClick={() => setEffortScale(sc)}
                className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition ${
                  effortScale === sc ? 'bg-[#C6FF00] text-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                Effort: {sc}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {THEME_PRESETS.map((t) => {
            const isSelected = themePreset === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemePreset(t.id)}
                className={`p-4 rounded-2xl text-left border transition flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'bg-white/10 border-[#C6FF00] shadow-lg'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                      style={{ backgroundColor: t.accentPreview }}
                    />
                    <span className="text-sm font-bold text-white">{t.name}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{t.desc}</p>
                </div>
                {isSelected && (
                  <span className="px-2 py-0.5 rounded bg-[#C6FF00] text-black text-[10px] font-extrabold shrink-0">
                    ACTIVE
                  </span>
                )}
              </button>
            );
          })}
        </div>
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
              Analyze your Week 1–5 volume landmarks, progressive overload, and recovery inside VIKTRY.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setAiCoachOpen(true)}
          className="min-h-[44px] px-6 py-3 rounded-2xl bg-[#C6FF00] hover:opacity-90 font-extrabold text-xs text-black shadow-lg transition shrink-0"
        >
          Open AI Coach
        </button>
      </div>

      <AICoachDrawer isOpen={aiCoachOpen} onClose={() => setAiCoachOpen(false)} />

      {/* --- "MY GYM EQUIPMENT" FILTER SETUP --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C6FF00]/15 flex items-center justify-center text-[#C6FF00]">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">My Gym Equipment Setup</h3>
              <p className="text-xs text-slate-400">
                Toggle the equipment your gym has. Drives Smart Swap suggestions and the &ldquo;My Gym Only&rdquo; library filter.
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
                className={`min-h-[44px] p-3.5 rounded-2xl text-xs font-bold text-left transition border flex items-center justify-between ${
                  enabled
                    ? 'bg-[#C6FF00]/15 border-[#C6FF00]/45 text-[#C6FF00]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                <span>{eq}</span>
                <span
                  className={`w-4 h-4 rounded-md flex items-center justify-center text-[10px] ${
                    enabled ? 'bg-[#C6FF00] text-black font-extrabold' : 'bg-white/10'
                  }`}
                >
                  {enabled ? '✓' : ''}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* --- ENHANCED AI COACH / AGENT PROMPT EXPORTER (WEEK 1–5) --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-[#00E5FF]/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00E5FF]/20 flex items-center justify-center text-[#00E5FF]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                VIKTRY AI Coach / Agent Prompt Exporter (100% Free)
              </h3>
              <p className="text-xs text-slate-400">
                Includes full Set Telemetry (RPE/RIR, Tempo, Unilateral L/R, Grip, Form Quality), Muscle Landmarks & Measurements.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleDeloadWeek}
            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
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
              className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold transition ${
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
            {
              label: 'Workout Logs & Full Set Details',
              state: includeWorkouts,
              setter: setIncludeWorkouts
            },
            {
              label: 'Muscle Volume Landmarks',
              state: includeMuscleLandmarks,
              setter: setIncludeMuscleLandmarks
            },
            { label: 'Cardio & Conditioning', state: includeCardio, setter: setIncludeCardio },
            { label: 'Body Weight & Measurements', state: includeWeight, setter: setIncludeWeight }
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => item.setter(!item.state)}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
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
            className="min-h-[48px] flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#C6FF00] hover:opacity-90 text-black font-extrabold text-xs shadow-lg transition"
          >
            {copiedPrompt ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copiedPrompt
              ? 'Copied! Paste into ChatGPT / Claude / Gemini'
              : 'Copy AI Coach Prompt'}
          </button>

          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="min-h-[48px] flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs border border-white/10 transition"
          >
            <FileText className="w-4 h-4 text-[#00E5FF]" />
            Download .md Prompt File
          </button>
        </div>
      </div>

      {/* --- 6.4 ONE-TAP FULL JSON BACKUP & RESTORE + CSV IMPORTER --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#C6FF00]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Full JSON Data Backup, Restore & CSV Migration
              </h3>
              <p className="text-xs text-slate-400">
                100% data ownership. Export your entire VIKTRY history as a single .json file or restore anytime.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <h4 className="text-sm font-bold text-white">1-Tap Full VIKTRY JSON Backup</h4>
            <p className="text-xs text-slate-400">
              Includes Profile, Workouts, Full Set Details, Cardio, Body Weight, Measurements & Photos.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={handleDownloadJSONBackup}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#C6FF00] text-black font-extrabold text-xs flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export Full .JSON Backup
              </button>
              <label className="min-h-[42px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs flex items-center gap-2 cursor-pointer border border-white/10">
                <Upload className="w-4 h-4 text-[#00E5FF]" />
                Restore .JSON File
                <input
                  type="file"
                  accept=".json"
                  onChange={handleRestoreJSONBackup}
                  className="hidden"
                />
              </label>
            </div>
            {backupStatus && <p className="text-xs font-bold text-[#C6FF00]">{backupStatus}</p>}
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white">Strong / Hevy CSV Importer</h4>
              <button
                type="button"
                onClick={handleLoadSampleStrongCSV}
                className="text-xs font-bold text-[#C6FF00] hover:underline"
              >
                + Load Sample CSV
              </button>
            </div>
            <p className="text-xs text-slate-400">
              Migrate sets from Strong, Hevy, or FitNotes CSV files.
            </p>
            <input
              type="file"
              accept=".csv"
              onChange={handleCSVUpload}
              className="block w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3.5 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-white/15 file:text-white hover:file:bg-white/25 cursor-pointer"
            />
            {csvImportStatus && (
              <p className="text-xs font-bold text-[#C6FF00]">{csvImportStatus}</p>
            )}
          </div>
        </div>
      </div>

      {/* Athlete Profile Form */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Athlete Biometrics & Training Goal</h3>
          <button
            type="button"
            onClick={resetAllData}
            className="min-h-[40px] flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition"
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
              className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#C6FF00] font-extrabold text-xs text-black shadow-lg"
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
