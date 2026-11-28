import React, { useState } from 'react';
import { useFormaStore } from '../store/formaStore';
import { User, Settings, Download, RefreshCw, ShieldCheck, Check, Sparkles, Copy, FileText, Crown } from 'lucide-react';

export const ProfileSettings: React.FC = () => {
  const { 
    profile, 
    updateProfile, 
    workoutSessions, 
    cardioSessions, 
    bodyWeightLogs, 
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

  // AI Coach Prompt Exporter state
  const [rangePreset, setRangePreset] = useState<'this_week' | 'last_2_weeks' | 'week_1_to_5' | 'all_time'>('week_1_to_5');
  const [includeWorkouts, setIncludeWorkouts] = useState(true);
  const [includeWeight, setIncludeWeight] = useState(true);
  const [includeCardio, setIncludeCardio] = useState(true);
  const [copySuccess, setCopySuccess] = useState(false);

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

  const generatePromptText = () => {
    const totalVolume = workoutSessions.reduce((acc, s) => acc + s.totalVolume, 0);
    const totalCardioMin = Math.round(cardioSessions.reduce((acc, c) => acc + c.durationSeconds, 0) / 60);
    const startW = bodyWeightLogs[0]?.weightKg || profile.startingWeightKg;
    const endW = bodyWeightLogs[bodyWeightLogs.length - 1]?.weightKg || startW;

    return `Act as an elite hypertrophy coach, sports scientist, and nutrition strategist.
Review my actual training, cardio, and body weight data from Week 1 to Week 5 below.

ATHLETE PROFILE:
- Name: ${profile.displayName}
- Age: ${profile.age}
- Height: ${profile.heightCm} cm
- Current Weight: ${endW} kg (Started at ${startW} kg)
- Goal: ${profile.primaryGoal}
- Experience Level: ${profile.fitnessLevel}
- Split: 6-Day Hypertrophy Split (Monday Rest Day)

SUMMARY METRICS (WEEK 1 – WEEK 5):
- Consistency: ${workoutSessions.length} completed sessions logged
- Total Volume Lifted: ${totalVolume} kg
- Body Weight Change: ${startW} kg -> ${endW} kg
- Cardio Total: ${totalCardioMin} mins across ${cardioSessions.length} sessions

LOGGED SESSIONS SAMPLE:
${workoutSessions.map(s => `- ${s.date} (${s.splitTitle}): ${s.completedSetsCount} sets, ${s.totalVolume} kg tonnage`).join('\n')}

WHAT I NEED FROM YOU:
1. Identify which lifts are progressing well and which are plateauing.
2. Give exact progressive overload weight/rep targets for next week.
3. Evaluate my volume, recovery, and body weight trend against my goal.
4. Suggest any exercise swaps or deload adjustments.`;
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(generatePromptText());
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 3000);
  };

  const handleDownloadPrompt = () => {
    const text = generatePromptText();
    const blob = new Blob([text], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FORMA_Coach_Review_Week1_to_Week5.md`;
    a.click();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      {/* Header */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Profile & AI Coach Exporter</h1>
          <p className="text-sm text-slate-400 mt-1">Manage biometrics, training data exports, and Pro membership.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleIsPro}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-black transition ${
              isPro ? 'bg-[#C6FF00] text-black shadow-lg shadow-[#C6FF00]/20' : 'bg-white/10 text-white'
            }`}
          >
            <Crown className="w-4 h-4" />
            {isPro ? 'FORMA PRO ACTIVE' : 'FREE TIER (UPGRADE)'}
          </button>
        </div>
      </div>

      {/* --- FLAGSHIP AI TRAINER / AGENT EXPORTER --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-[#C6FF00]/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#C6FF00]/20 flex items-center justify-center text-[#C6FF00]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">AI Trainer / Agent Prompt Exporter</h3>
            <p className="text-xs text-slate-400">Compile your training data into an elite LLM coaching prompt.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="text-xs text-slate-400">Week Range Preset</label>
            <select
              value={rangePreset}
              onChange={(e) => setRangePreset(e.target.value as any)}
              className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white"
            >
              <option value="this_week" className="bg-[#14161C]">This Week</option>
              <option value="last_2_weeks" className="bg-[#14161C]">Last 2 Weeks</option>
              <option value="week_1_to_5" className="bg-[#14161C]">Week 1 to Week 5 (Full Block)</option>
              <option value="all_time" className="bg-[#14161C]">All Time History</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-slate-400 block">Export Inclusions</label>
            <div className="flex flex-wrap gap-3 pt-1">
              <label className="flex items-center gap-2 text-xs text-slate-200">
                <input type="checkbox" checked={includeWorkouts} onChange={(e) => setIncludeWorkouts(e.target.checked)} className="accent-[#C6FF00]" />
                Workouts & Volume
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-200">
                <input type="checkbox" checked={includeWeight} onChange={(e) => setIncludeWeight(e.target.checked)} className="accent-[#C6FF00]" />
                Body Weight Trend
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-200">
                <input type="checkbox" checked={includeCardio} onChange={(e) => setIncludeCardio(e.target.checked)} className="accent-[#C6FF00]" />
                Cardio Sessions
              </label>
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4 border-t border-white/10">
          <button
            onClick={handleCopyPrompt}
            className="flex-1 py-3.5 rounded-2xl bg-[#C6FF00] hover:bg-[#b0e000] font-black text-xs text-black flex items-center justify-center gap-2 shadow-lg shadow-[#C6FF00]/20 transition"
          >
            <Copy className="w-4 h-4" />
            {copySuccess ? 'Copied Prompt to Clipboard!' : 'Copy AI Coach Prompt'}
          </button>
          <button
            onClick={handleDownloadPrompt}
            className="flex-1 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 font-bold text-xs text-white flex items-center justify-center gap-2 transition"
          >
            <FileText className="w-4 h-4 text-[#C6FF00]" />
            Download .md Prompt File
          </button>
        </div>
      </div>

      {/* Profile Biometrics Form */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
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
              <label className="text-xs text-slate-400">Age</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Height (cm)</label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Starting Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4">
            {savedSuccess && (
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[#C6FF00]">
                <Check className="w-4 h-4" /> Profile saved successfully
              </span>
            )}
            <button
              type="submit"
              className="ml-auto px-6 py-3 rounded-2xl bg-[#C6FF00] hover:bg-[#b0e000] font-black text-xs text-black shadow-lg transition"
            >
              Save Biometrics
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
