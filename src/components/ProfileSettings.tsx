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
  HelpCircle,
  Trash2,
  AlertTriangle,
  RotateCcw,
  X
} from 'lucide-react';
import { AICoachDrawer } from './AICoachDrawer';
import { VijtryLogo } from './ViktryLogo';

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

interface ThemeMeta {
  id: ThemePreset;
  name: string;
  category: 'Athletic Dark' | 'Bold & Architectural' | 'Clean & Modern' | 'Organic & Calm';
  desc: string;
  canvasColor: string;
  accentPrimary: string;
  accentSecondary: string;
  borderStyle: string;
  radiusLabel: string;
}

const THEME_GALLERY: ThemeMeta[] = [
  // A. Athletic Dark
  {
    id: 'vijtry-liquid',
    name: 'VIJTRY Liquid Glass (Default)',
    category: 'Athletic Dark',
    desc: 'Deep #080A0F obsidian canvas, frosted blur(20px) glass, Electric Volt (#C6FF00) & Cyan (#00E5FF).',
    canvasColor: '#080A0F',
    accentPrimary: '#C6FF00',
    accentSecondary: '#00E5FF',
    borderStyle: '1px solid rgba(255,255,255,0.2)',
    radiusLabel: '24px Liquid'
  },
  {
    id: 'industrial',
    name: 'Industrial',
    category: 'Athletic Dark',
    desc: 'Dark gunmetal #141619, steel plates #1E2227, Safety Orange (#FF5C00) & Caution Yellow (#FACC15).',
    canvasColor: '#141619',
    accentPrimary: '#FF5C00',
    accentSecondary: '#FACC15',
    borderStyle: '1px solid #374151',
    radiusLabel: '4px Chamfer'
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    category: 'Athletic Dark',
    desc: 'Pure architectural grayscale (#09090B canvas, #141417 cards, #FFFFFF primary accent).',
    canvasColor: '#09090B',
    accentPrimary: '#FFFFFF',
    accentSecondary: '#A1A1AA',
    borderStyle: '1px solid #27272A',
    radiusLabel: '12px Pure'
  },

  // B. Bold & Architectural
  {
    id: 'brutalist',
    name: 'Brutalist',
    category: 'Bold & Architectural',
    desc: 'Raw concrete off-white #EFECE6, pure black #0D0D0D ink, 0px radius, stark 2px solid borders.',
    canvasColor: '#EFECE6',
    accentPrimary: '#0D0D0D',
    accentSecondary: '#4A4A45',
    borderStyle: '2px solid #0D0D0D',
    radiusLabel: '0px Stark'
  },
  {
    id: 'neo-brutalism',
    name: 'Neo-Brutalism',
    category: 'Bold & Architectural',
    desc: 'Warm cream #FFFDF5, 3px solid #000000 borders, hard offset shadows, Electric Yellow & Hot Magenta.',
    canvasColor: '#FFFDF5',
    accentPrimary: '#FFE500',
    accentSecondary: '#FF3366',
    borderStyle: '3px solid #000000',
    radiusLabel: '8px Offset'
  },
  {
    id: 'bauhaus',
    name: 'Bauhaus',
    category: 'Bold & Architectural',
    desc: 'Gallery paper #F5F1E8, primary Bauhaus Red (#D92B2B), Cobalt Blue (#1E4E9E) & Mustard Yellow.',
    canvasColor: '#F5F1E8',
    accentPrimary: '#D92B2B',
    accentSecondary: '#1E4E9E',
    borderStyle: '2px solid #111111',
    radiusLabel: '0px / Pill'
  },
  {
    id: 'swiss-style',
    name: 'Swiss Style',
    category: 'Bold & Architectural',
    desc: 'Crisp #F7F7F5 canvas, Swiss Signal Red (#E60012), strict 1px black grid hairlines, 0px radius.',
    canvasColor: '#F7F7F5',
    accentPrimary: '#E60012',
    accentSecondary: '#0A0A0A',
    borderStyle: '1px solid #0A0A0A',
    radiusLabel: '0px Grid'
  },
  {
    id: 'grid-based',
    name: 'Grid-Based',
    category: 'Bold & Architectural',
    desc: 'Technical drafting canvas #0D1117 with 24×24px graph grid, exposed 1px borders & Electric Cyan.',
    canvasColor: '#0D1117',
    accentPrimary: '#38BDF8',
    accentSecondary: '#22D3EE',
    borderStyle: '1px solid #30363D',
    radiusLabel: '2px Draft'
  },
  {
    id: 'wireframe',
    name: 'Wireframe',
    category: 'Bold & Architectural',
    desc: 'Blueprint CAD #FFFFFF canvas, 1.5px dashed #1E293B outlines, Blueprint Blue (#2563EB) active states.',
    canvasColor: '#FFFFFF',
    accentPrimary: '#2563EB',
    accentSecondary: '#0F172A',
    borderStyle: '1.5px dashed #1E293B',
    radiusLabel: '4px CAD'
  },
  {
    id: 'deconstructivism',
    name: 'Deconstructivism',
    category: 'Bold & Architectural',
    desc: 'High-contrast obsidian #0B0C10, clipped corner cards, vivid Crimson (#FF2E54) & Acid Lime (#B4FF00).',
    canvasColor: '#0B0C10',
    accentPrimary: '#FF2E54',
    accentSecondary: '#B4FF00',
    borderStyle: '1.5px solid #FF2E54',
    radiusLabel: 'Clipped 0px'
  },
  {
    id: 'anti-design',
    name: 'Anti-Design',
    category: 'Bold & Architectural',
    desc: 'Stark #000000 canvas, #00FF41 terminal green & #FF00FF electric magenta with raw monospace energy.',
    canvasColor: '#000000',
    accentPrimary: '#00FF41',
    accentSecondary: '#FF00FF',
    borderStyle: '2px solid #00FF41',
    radiusLabel: '0px Raw'
  },

  // C. Clean & Modern
  {
    id: 'bento',
    name: 'Bento',
    category: 'Clean & Modern',
    desc: 'Soft cool-gray #F1F3F6 canvas, pure #FFFFFF modular tiles, 24px corners, Indigo & Emerald accents.',
    canvasColor: '#F1F3F6',
    accentPrimary: '#4F46E5',
    accentSecondary: '#10B981',
    borderStyle: '1px solid rgba(17,24,39,0.1)',
    radiusLabel: '24px Bento'
  },
  {
    id: 'flat-design',
    name: 'Flat Design',
    category: 'Clean & Modern',
    desc: 'Zero shadows, zero blurs. Matte #F4F6F8 canvas, solid Teal (#0D9488) & Coral (#F97316) blocks.',
    canvasColor: '#F4F6F8',
    accentPrimary: '#0D9488',
    accentSecondary: '#F97316',
    borderStyle: '1px solid #CBD5E1',
    radiusLabel: '10px Flat'
  },
  {
    id: 'modernism',
    name: 'Modernism',
    category: 'Clean & Modern',
    desc: 'Functionalist dark-slate #111318 canvas, refined #1A1D24 surfaces, timeless Cobalt (#3B82F6).',
    canvasColor: '#111318',
    accentPrimary: '#3B82F6',
    accentSecondary: '#60A5FA',
    borderStyle: '1px solid #2E3440',
    radiusLabel: '8px Clean'
  },
  {
    id: 'minimalistic',
    name: 'Minimalistic',
    category: 'Clean & Modern',
    desc: 'Ultra-clean #FAFAFA canvas, #FFFFFF cards, hairline 1px #E4E4E7 borders, soft Charcoal (#18181B).',
    canvasColor: '#FAFAFA',
    accentPrimary: '#18181B',
    accentSecondary: '#52525B',
    borderStyle: '1px solid #E4E4E7',
    radiusLabel: '12px Airy'
  },
  {
    id: 'exaggerated-minimalism',
    name: 'Exaggerated Minimalism',
    category: 'Clean & Modern',
    desc: 'Stark #FFFFFF canvas, pure #000000 ink, oversized bold display typography & extreme negative space.',
    canvasColor: '#FFFFFF',
    accentPrimary: '#000000',
    accentSecondary: '#262626',
    borderStyle: '1px solid #E5E5E5',
    radiusLabel: '4px Stark'
  },

  // D. Organic & Calm
  {
    id: 'japandi',
    name: 'Japandi',
    category: 'Organic & Calm',
    desc: 'Warm linen #F4EFE6 canvas, rice-paper #FAF7F2 cards, muted Sage (#5F7161) & Warm Oak (#A47148).',
    canvasColor: '#F4EFE6',
    accentPrimary: '#5F7161',
    accentSecondary: '#A47148',
    borderStyle: '1px solid #DFD7C8',
    radiusLabel: '16px Soft'
  },
  {
    id: 'wabi-sabi',
    name: 'Wabi-Sabi',
    category: 'Organic & Calm',
    desc: 'Earthy raw stone #EAE4DC canvas, Terracotta (#9E543A) & Moss (#556350), Playfair Display serif headings.',
    canvasColor: '#EAE4DC',
    accentPrimary: '#9E543A',
    accentSecondary: '#556350',
    borderStyle: '1px solid #D2C8BC',
    radiusLabel: '14px Organic'
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    category: 'Organic & Calm',
    desc: 'Nordic frost #F8FAFC canvas, pure snow #FFFFFF cards, Fjord Blue (#2563EB) & Pine (#15803D).',
    canvasColor: '#F8FAFC',
    accentPrimary: '#2563EB',
    accentSecondary: '#15803D',
    borderStyle: '1px solid #E2E8F0',
    radiusLabel: '16px Nordic'
  }
];

const THEME_CATEGORIES = [
  'Athletic Dark',
  'Bold & Architectural',
  'Clean & Modern',
  'Organic & Calm'
] as const;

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
    wipeAllLoggedHistory,
    resetWorkoutScheduleToDefault,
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

  // Safe Reset Modal State
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetConfirmText, setResetConfirmText] = useState('');
  const [scheduleResetToast, setScheduleResetToast] = useState<string | null>(null);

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
        `Successfully imported ${parsedRows.length || Math.max(0, lines.length - 1)} sets into VIJTRY history!`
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
    setCsvImportStatus('Imported 4 sample Strong CSV sets into VIJTRY Workout History!');
  };

  // One-Tap Full JSON Backup & Restore (vijtry-backup-YYYY-MM-DD.json)
  const handleDownloadJSONBackup = () => {
    const json = exportFullBackupJSON();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vijtry-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupStatus('Full VIJTRY JSON Backup downloaded successfully.');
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
          ? 'Full VIJTRY dataset restored from JSON backup!'
          : 'Invalid JSON backup file format.'
      );
    };
    reader.readAsText(file);
  };

  const handleConfirmWipeAllData = () => {
    if (resetConfirmText !== 'RESET') return;
    wipeAllLoggedHistory();
    setShowResetModal(false);
    setResetConfirmText('');
    setActiveTab('dashboard');
  };

  const handleResetScheduleOnly = () => {
    resetWorkoutScheduleToDefault();
    setScheduleResetToast('VIJTRY 6-Day Split (Monday Rest Day) restored to default.');
    setTimeout(() => setScheduleResetToast(null), 3500);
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

    const sessionLines =
      workoutSessions.length === 0
        ? '  * No sessions logged yet (Clean Day 1 State).'
        : workoutSessions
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

    return `# VIJTRY ATHLETIC COMMAND CENTER — AI COACH REPORT
Tagline: "Own the rep. Claim the victory."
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
3. Give me exact target weights and rep targets for my next 6-Day VIJTRY cycle.`;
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
    a.download = `vijtry-ai-coach-prompt-${weekRange}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Header — VIJTRY Brand & 19-Theme Engine */}
      <div className="glass-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <VijtryLogo size="sm" subtitle="Own the rep. Claim the victory." />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
            Profile, 19-Theme Design Studio &amp; Data Reset
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Personalize your active design movement ({themePreset}), gym equipment, effort scale ({effortScale}), and safe data controls.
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

      {/* --- SECTION 4: PRODUCTION-GRADE 19-THEME DESIGN SYSTEM STUDIO --- */}
      <div className="glass-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C6FF00]/15 flex items-center justify-center text-[#C6FF00]">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                19-Theme Design System Engine ({THEME_GALLERY.length} Movements)
              </h3>
              <p className="text-xs text-slate-400">
                Token-driven architecture transforming typography, borders, radii, shadows, and colors with WCAG AA contrast.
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

        <div className="space-y-6">
          {THEME_CATEGORIES.map((category) => {
            const categoryThemes = THEME_GALLERY.filter((t) => t.category === category);
            return (
              <div key={category} className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#C6FF00]">
                    {category} ({categoryThemes.length})
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {categoryThemes.map((t) => {
                    const isSelected = themePreset === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setThemePreset(t.id)}
                        className={`p-4 text-left border transition flex flex-col justify-between gap-3 ${
                          isSelected
                            ? 'bg-white/10 border-[#C6FF00] shadow-lg ring-2 ring-[#C6FF00]/40'
                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                        style={{ borderRadius: 'var(--radius-control)' }}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-white">{t.name}</span>
                            {isSelected && (
                              <span className="px-2 py-0.5 rounded bg-[#C6FF00] text-black text-[10px] font-extrabold shrink-0">
                                ACTIVE
                              </span>
                            )}
                          </div>

                          {/* Mini 3-Color + Border-Style Live Preview Chip */}
                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            <div
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md"
                              style={{
                                backgroundColor: t.canvasColor,
                                border: t.borderStyle
                              }}
                            >
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/20"
                                style={{ backgroundColor: t.canvasColor }}
                                title="Canvas"
                              />
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/20"
                                style={{ backgroundColor: t.accentPrimary }}
                                title="Primary Accent"
                              />
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/20"
                                style={{ backgroundColor: t.accentSecondary }}
                                title="Secondary Accent"
                              />
                            </div>
                            <span className="text-[10px] font-mono text-slate-400">
                              {t.radiusLabel}
                            </span>
                          </div>

                          <p className="text-xs text-slate-400 leading-relaxed">{t.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* --- SECTION 3: SAFE "RESET DATA" CONTROL (WIPE FAKE / TEST DATA) --- */}
      <div
        className="glass-card p-6 sm:p-8 space-y-5 border"
        style={{ borderColor: 'var(--accent-danger)' }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'rgba(255, 59, 92, 0.15)',
                color: 'var(--accent-danger)'
              }}
            >
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Data Management &amp; Safe Reset (Start Fresh on Day 1)
              </h3>
              <p className="text-xs text-slate-400">
                Wipe preloaded test/demo logs to start with a clean slate while preserving your account, theme, and 6-day VIJTRY schedule.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Action 1: Wipe All Logs & Progress */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white">
                Reset All Logs &amp; Progress (Clear Test/Fake Data)
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Deletes all logged workouts, sets, cardio, body weight logs, measurements, habits, and photos. Preserves your profile, theme, and 6-day VIJTRY schedule.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setResetConfirmText('');
                setShowResetModal(true);
              }}
              style={{
                backgroundColor: 'var(--accent-danger)',
                color: '#FFFFFF',
                borderRadius: 'var(--radius-control)'
              }}
              className="min-h-[44px] px-4 py-2.5 text-xs font-extrabold flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition"
            >
              <Trash2 className="w-4 h-4" />
              Reset All Data (Wipe Logs)
            </button>
          </div>

          {/* Action 2: Reset Workout Schedule to Default */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white">
                Reset Workout Schedule to Default
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Restores the original VIJTRY 6-Day Hypertrophy Split (Monday Rest Day) without deleting any of your historical workout logs.
              </p>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleResetScheduleOnly}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white flex items-center justify-center gap-2 transition"
              >
                <RotateCcw className="w-4 h-4 text-[#C6FF00]" />
                Restore VIJTRY 6-Day Schedule
              </button>
              {scheduleResetToast && (
                <p className="text-xs font-bold text-[#C6FF00] text-center">{scheduleResetToast}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal requiring user to type RESET */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="w-full max-w-md glass-panel p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-5 h-5" style={{ color: 'var(--accent-danger)' }} />
                <h3 className="text-base font-extrabold text-white">
                  Confirm Reset All Logged Data
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              This will permanently wipe all workout sessions, set logs, cardio sessions, body weight logs, circumference measurements, daily habits, and progress photos so you can start Day 1 clean. Your profile, theme ({themePreset}), and 6-day VIJTRY split schedule will be preserved.
            </p>

            <button
              type="button"
              onClick={handleDownloadJSONBackup}
              className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-[#C6FF00] flex items-center justify-center gap-2 transition"
            >
              <Download className="w-4 h-4" />
              Download JSON Backup First
            </button>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 block">
                Type <span className="font-mono text-[#C6FF00]">RESET</span> below to unlock:
              </label>
              <input
                type="text"
                value={resetConfirmText}
                onChange={(e) => setResetConfirmText(e.target.value.trim().toUpperCase())}
                placeholder="Type RESET"
                className="w-full min-h-[44px] bg-black/50 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-mono text-white"
              />
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                disabled={resetConfirmText !== 'RESET'}
                onClick={handleConfirmWipeAllData}
                style={{
                  backgroundColor:
                    resetConfirmText === 'RESET' ? 'var(--accent-danger)' : 'rgba(255,59,92,0.25)',
                  color: '#FFFFFF',
                  borderRadius: 'var(--radius-control)'
                }}
                className="flex-1 min-h-[44px] py-2.5 text-xs font-extrabold transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Wipe All Logs &amp; Start Day 1
              </button>
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/10 text-xs font-bold text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* In-App AI Coach Trigger */}
      <div className="glass-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#C6FF00]/40">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#C6FF00]/20 flex items-center justify-center text-[#C6FF00] shrink-0">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Launch In-App VIJTRY AI Personal Trainer</h3>
            <p className="text-xs text-slate-400">
              Analyze your Week 1–5 volume landmarks, progressive overload, and recovery inside VIJTRY.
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
      <div className="glass-card p-6 sm:p-8 space-y-5">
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
      <div className="glass-card p-6 sm:p-8 space-y-6 border border-[#00E5FF]/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00E5FF]/20 flex items-center justify-center text-[#00E5FF]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                VIJTRY AI Coach / Agent Prompt Exporter (100% Free)
              </h3>
              <p className="text-xs text-slate-400">
                Includes full Set Telemetry (RPE/RIR, Tempo, Unilateral L/R, Grip, Form Quality), Muscle Landmarks &amp; Measurements.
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

      {/* --- ONE-TAP FULL JSON BACKUP & RESTORE + CSV IMPORTER --- */}
      <div className="glass-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#C6FF00]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Full JSON Data Backup, Restore &amp; CSV Migration
              </h3>
              <p className="text-xs text-slate-400">
                100% data ownership. Export your entire VIJTRY history as a single .json file or restore anytime.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <h4 className="text-sm font-bold text-white">1-Tap Full VIJTRY JSON Backup</h4>
            <p className="text-xs text-slate-400">
              Includes Profile, Workouts, Full Set Details, Cardio, Body Weight, Measurements &amp; Photos.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={handleDownloadJSONBackup}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#C6FF00] text-black font-extrabold text-xs flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export vijtry-backup.json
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
      <div className="glass-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Athlete Biometrics &amp; Training Goal</h3>
          <button
            type="button"
            onClick={() => {
              setResetConfirmText('');
              setShowResetModal(true);
            }}
            className="min-h-[40px] flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Wipe Test Logs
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
