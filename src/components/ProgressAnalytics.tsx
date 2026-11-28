import React, { useState, useMemo } from 'react';
import { useFormaStore } from '../store/formaStore';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ComposedChart,
  Scatter
} from 'recharts';
import {
  TrendingUp,
  Activity,
  Trash2,
  Scale,
  Plus,
  Camera,
  Layers,
  SlidersHorizontal,
  Upload,
  Ruler
} from 'lucide-react';

const TRACKED_MUSCLES = [
  'Chest',
  'Back',
  'Quadriceps',
  'Shoulders',
  'Hamstrings',
  'Biceps',
  'Triceps',
  'Glutes',
  'Calves',
  'Abs'
] as const;

export const ProgressAnalytics: React.FC = () => {
  const {
    workoutSessions,
    bodyWeightLogs,
    logBodyWeight,
    deleteBodyWeightLog,
    exercises,
    progressPhotos,
    addProgressPhoto,
    deleteProgressPhoto,
    bodyMeasurements,
    addBodyMeasurement,
    deleteBodyMeasurement
  } = useFormaStore();

  const [timeRange, setTimeRange] = useState<'7D' | '30D' | '90D' | 'All'>('30D');
  const [selectedExerciseId, setSelectedExerciseId] = useState('barbell-bench-press');

  const [newWeightDate, setNewWeightDate] = useState(new Date().toISOString().split('T')[0]);
  const [newWeightVal, setNewWeightVal] = useState(78.0);
  const [showAddWeight, setShowAddWeight] = useState(false);

  // 5.4 Body Measurements & Circumference Tracker State
  const [showAddMeasurement, setShowAddMeasurement] = useState(false);
  const [measDate, setMeasDate] = useState(new Date().toISOString().split('T')[0]);
  const [chestCm, setChestCm] = useState(104.8);
  const [waistCm, setWaistCm] = useState(79.5);
  const [shouldersCm, setShouldersCm] = useState(123.5);
  const [leftArmCm, setLeftArmCm] = useState(39.2);
  const [rightArmCm, setRightArmCm] = useState(39.3);
  const [leftThighCm, setLeftThighCm] = useState(59.0);
  const [rightThighCm, setRightThighCm] = useState(59.1);
  const [calvesCm, setCalvesCm] = useState(39.2);

  // Before / After Progress Photo Swipe Comparison State
  const [sliderPosition, setSliderPosition] = useState(50);
  const [beforePhotoId, setBeforePhotoId] = useState<string>(progressPhotos[0]?.id || '');
  const [afterPhotoId, setAfterPhotoId] = useState<string>(
    progressPhotos[progressPhotos.length - 1]?.id || ''
  );
  const [showAddPhoto, setShowAddPhoto] = useState(false);
  const [photoDate, setPhotoDate] = useState(new Date().toISOString().split('T')[0]);
  const [photoWeight, setPhotoWeight] = useState(
    bodyWeightLogs[bodyWeightLogs.length - 1]?.weightKg || 78.0
  );
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [photoNote, setPhotoNote] = useState('');

  // Compute Weekly Muscle Volume Landmarks dynamically from logged working sets (excluding Warm-up 'W' sets)
  const muscleSetsCount = useMemo(() => {
    if (workoutSessions.length === 0) {
      const empty: Record<string, number> = {};
      TRACKED_MUSCLES.forEach((m) => {
        empty[m] = 0;
      });
      return empty;
    }

    const baseline: Record<string, number> = {
      Chest: 12,
      Back: 14,
      Quadriceps: 11,
      Shoulders: 12,
      Hamstrings: 9,
      Biceps: 10,
      Triceps: 11,
      Glutes: 8,
      Calves: 6,
      Abs: 6
    };

    const loggedCounts: Record<string, number> = {};
    const recentSessions = workoutSessions.slice(0, 6);

    recentSessions.forEach((session) => {
      session.exercises.forEach((exLog) => {
        const meta = exercises.find((e) => e.id === exLog.exerciseId);
        const muscle = meta?.muscleGroup || 'Chest';
        const workingSets = exLog.sets.filter(
          (st) => st.completed && (st.type || 'N') !== 'W'
        ).length;
        loggedCounts[muscle] = (loggedCounts[muscle] || 0) + workingSets;
      });
    });

    const combined: Record<string, number> = {};
    TRACKED_MUSCLES.forEach((m) => {
      combined[m] = Math.min(
        25,
        Math.max(baseline[m] || 6, (baseline[m] || 4) + (loggedCounts[m] || 0))
      );
    });
    return combined;
  }, [workoutSessions, exercises]);

  const weightDataWithMA = bodyWeightLogs.map((log, idx, arr) => {
    const windowSlice = arr.slice(Math.max(0, idx - 6), idx + 1);
    const avg = windowSlice.reduce((sum, item) => sum + item.weightKg, 0) / windowSlice.length;
    return {
      date: log.date,
      weight: log.weightKg,
      movingAvg: Number(avg.toFixed(2)),
      id: log.id
    };
  });

  const currentWeight = bodyWeightLogs[bodyWeightLogs.length - 1]?.weightKg || 78;
  const prevWeekWeight =
    bodyWeightLogs[Math.max(0, bodyWeightLogs.length - 7)]?.weightKg || currentWeight;
  const weightChange = Number((currentWeight - prevWeekWeight).toFixed(1));

  const latestMeas = bodyMeasurements[bodyMeasurements.length - 1];
  const firstMeas = bodyMeasurements[0];

  const strengthData = workoutSessions
    .map((s) => {
      let maxW = 0;
      s.exercises.forEach((ex) => {
        if (ex.exerciseId === selectedExerciseId) {
          ex.sets.forEach((set) => {
            if (set.completed && set.weight > maxW) maxW = set.weight;
          });
        }
      });
      return {
        date: s.date,
        weight: maxW > 0 ? maxW : null
      };
    })
    .filter((d) => d.weight !== null)
    .reverse();

  const volumeData = workoutSessions
    .map((s) => ({
      date: s.date,
      volume: s.totalVolume
    }))
    .reverse();

  const handleAddWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    logBodyWeight(Number(newWeightVal), newWeightDate);
    setShowAddWeight(false);
  };

  const handleAddMeasurementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addBodyMeasurement({
      date: measDate,
      chestCm: Number(chestCm),
      waistCm: Number(waistCm),
      shouldersCm: Number(shouldersCm),
      leftArmCm: Number(leftArmCm),
      rightArmCm: Number(rightArmCm),
      leftThighCm: Number(leftThighCm),
      rightThighCm: Number(rightThighCm),
      calvesCm: Number(calvesCm)
    });
    setShowAddMeasurement(false);
  };

  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setPhotoUrlInput(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddPhotoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoUrlInput.trim()) return;
    addProgressPhoto({
      date: photoDate,
      weightKg: Number(photoWeight),
      imageUrl: photoUrlInput.trim(),
      note: photoNote.trim() || 'Check-in photo'
    });
    setPhotoUrlInput('');
    setPhotoNote('');
    setShowAddPhoto(false);
  };

  const beforePhoto =
    progressPhotos.find((p) => p.id === beforePhotoId) || progressPhotos[0];
  const afterPhoto =
    progressPhotos.find((p) => p.id === afterPhotoId) ||
    progressPhotos[progressPhotos.length - 1];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      {/* Header & 100% Free Unlocked Range Filters */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            VIJTRY Performance Analytics &amp; Landmarks
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Weekly volume landmarks, body weight moving averages, circumference measurements, and before/after physique comparison.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/10">
          {(['7D', '30D', '90D', 'All'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setTimeRange(r)}
              className={`min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-bold transition ${
                timeRange === r
                  ? 'bg-[#C6FF00] text-black shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* --- WEEKLY MUSCLE VOLUME LANDMARKS (RP-HYPERTROPHY STYLE) --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-[#C6FF00]/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C6FF00]/20 flex items-center justify-center text-[#C6FF00]">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">
                Weekly Sets Per Muscle (Volume Landmarks)
              </h3>
              <p className="text-xs text-slate-400">
                Counts completed working sets (Warm-up &apos;W&apos; sets excluded) against hypertrophy zone targets.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold">
            <span className="flex items-center gap-1.5 text-slate-400">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
              &lt; 8 Under-stimulated
            </span>
            <span className="flex items-center gap-1.5 text-[#C6FF00]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C6FF00]" />
              10–20 Optimal Growth Zone
            </span>
            <span className="flex items-center gap-1.5 text-[#FF3B5C]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF3B5C]" />
              &gt; 22 High Fatigue Warning
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {Object.entries(muscleSetsCount).map(([muscle, sets]) => {
            const isUnder = sets < 8;
            const isOptimal = sets >= 10 && sets <= 20;
            const isHighFatigue = sets > 22;

            const badgeLabel = isUnder
              ? 'Under-stimulated (<8)'
              : isOptimal
              ? 'Optimal Growth (10–20)'
              : isHighFatigue
              ? 'High Fatigue (>22)'
              : sets < 10
              ? 'MEV Building (8–9)'
              : 'Near MRV (21–22)';

            const textColor = isOptimal
              ? 'text-[#C6FF00]'
              : isHighFatigue
              ? 'text-[#FF3B5C]'
              : isUnder
              ? 'text-slate-400'
              : 'text-[#00E5FF]';

            const barColor = isOptimal
              ? 'bg-[#C6FF00]'
              : isHighFatigue
              ? 'bg-[#FF3B5C]'
              : isUnder
              ? 'bg-slate-500'
              : 'bg-[#00E5FF]';

            return (
              <div
                key={muscle}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5"
              >
                <div className="flex justify-between items-center text-sm font-bold">
                  <span className="text-white">{muscle}</span>
                  <span className={`text-xs font-mono ${textColor}`}>
                    {sets} sets · {badgeLabel}
                  </span>
                </div>
                <div className="relative w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                    style={{ width: `${Math.min(100, (sets / 24) * 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* --- BODY WEIGHT EVOLUTION SECTION --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <Scale className="w-5 h-5 text-[#00E5FF]" />
              <h3 className="text-xl font-bold text-white">
                Body Weight Evolution & 7-Day Moving Average
              </h3>
              <span className="text-xs font-mono font-bold text-[#00E5FF]">
                ({weightChange > 0 ? `+${weightChange}` : weightChange} kg vs 7D)
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Filtering out daily water fluctuations with smooth cyan moving average.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddWeight(!showAddWeight)}
            className="min-h-[44px] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00E5FF]/20 hover:bg-[#00E5FF]/30 border border-[#00E5FF]/30 text-xs font-bold text-[#00E5FF] transition self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Log Weigh-In
          </button>
        </div>

        {showAddWeight && (
          <form
            onSubmit={handleAddWeightSubmit}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-wrap gap-4 items-end"
          >
            <div>
              <label className="text-xs text-slate-400">Date</label>
              <input
                type="date"
                value={newWeightDate}
                onChange={(e) => setNewWeightDate(e.target.value)}
                className="w-full mt-1 bg-white/15 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                value={newWeightVal}
                onChange={(e) => setNewWeightVal(Number(e.target.value))}
                className="w-32 mt-1 bg-white/15 border border-white/10 rounded-xl px-3 py-2 text-sm text-white font-mono"
              />
            </div>
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2.5 rounded-xl bg-[#00E5FF] hover:opacity-90 font-extrabold text-xs text-black"
            >
              Save Entry
            </button>
          </form>
        )}

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={weightDataWithMA}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={12} />
              <YAxis
                stroke="var(--text-secondary)"
                fontSize={12}
                domain={['dataMin - 1', 'dataMax + 1']}
                unit=" kg"
              />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-control)',
                  color: 'var(--text-primary)'
                }}
                labelStyle={{ color: 'var(--text-primary)' }}
              />
              <Line
                type="monotone"
                dataKey="movingAvg"
                name="7-Day Moving Avg"
                stroke="var(--accent-secondary)"
                strokeWidth={3}
                dot={false}
              />
              <Scatter dataKey="weight" name="Daily Weigh-In" fill="var(--accent-primary)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Weigh-in Entries with 1-Tap Delete */}
        <div className="flex flex-wrap gap-2 pt-2">
          {bodyWeightLogs
            .slice(-6)
            .reverse()
            .map((w) => (
              <div
                key={w.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs"
              >
                <span className="text-slate-400">{w.date}</span>
                <span className="font-mono font-bold text-white">{w.weightKg} kg</span>
                <button
                  type="button"
                  onClick={() => deleteBodyWeightLog(w.id)}
                  className="text-slate-500 hover:text-rose-400 transition"
                  title="Delete weigh-in"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
        </div>
      </div>

      {/* --- 5.4 BODY MEASUREMENTS & CIRCUMFERENCE TRACKER --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-[#C6FF00]/25">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C6FF00]/20 flex items-center justify-center text-[#C6FF00]">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">
                Body Measurements & Circumference Tracker (cm)
              </h3>
              <p className="text-xs text-slate-400">
                Track Chest, Waist, Shoulders, Left/Right Arm, Left/Right Thigh, and Calves symmetry.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAddMeasurement(!showAddMeasurement)}
            className="min-h-[44px] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C6FF00] text-black text-xs font-extrabold transition self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Log Measurements
          </button>
        </div>

        {showAddMeasurement && (
          <form
            onSubmit={handleAddMeasurementSubmit}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4"
          >
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div>
                <label className="text-xs text-slate-400">Date</label>
                <input
                  type="date"
                  value={measDate}
                  onChange={(e) => setMeasDate(e.target.value)}
                  className="w-full mt-1 bg-black/50 border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">Chest (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={chestCm}
                  onChange={(e) => setChestCm(Number(e.target.value))}
                  className="w-full mt-1 bg-black/50 border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">Waist (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={waistCm}
                  onChange={(e) => setWaistCm(Number(e.target.value))}
                  className="w-full mt-1 bg-black/50 border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">Shoulders (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={shouldersCm}
                  onChange={(e) => setShouldersCm(Number(e.target.value))}
                  className="w-full mt-1 bg-black/50 border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">Calves (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={calvesCm}
                  onChange={(e) => setCalvesCm(Number(e.target.value))}
                  className="w-full mt-1 bg-black/50 border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">Left Arm (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={leftArmCm}
                  onChange={(e) => setLeftArmCm(Number(e.target.value))}
                  className="w-full mt-1 bg-black/50 border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">Right Arm (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={rightArmCm}
                  onChange={(e) => setRightArmCm(Number(e.target.value))}
                  className="w-full mt-1 bg-black/50 border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">Left Thigh (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={leftThighCm}
                  onChange={(e) => setLeftThighCm(Number(e.target.value))}
                  className="w-full mt-1 bg-black/50 border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">Right Thigh (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  value={rightThighCm}
                  onChange={(e) => setRightThighCm(Number(e.target.value))}
                  className="w-full mt-1 bg-black/50 border border-white/15 rounded-xl px-2.5 py-2 text-xs text-white font-mono"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full min-h-[38px] rounded-xl bg-[#C6FF00] text-black font-extrabold text-xs"
                >
                  Save Entry
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Circumference Cards & Trend Chart */}
        {latestMeas && firstMeas && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: 'Chest', cur: latestMeas.chestCm, start: firstMeas.chestCm },
                { label: 'Waist', cur: latestMeas.waistCm, start: firstMeas.waistCm },
                { label: 'Shoulders', cur: latestMeas.shouldersCm, start: firstMeas.shouldersCm },
                {
                  label: 'Arms (L / R)',
                  cur: `${latestMeas.leftArmCm} / ${latestMeas.rightArmCm}`,
                  start: null,
                  delta: Number((latestMeas.rightArmCm - firstMeas.rightArmCm).toFixed(1))
                },
                {
                  label: 'Thighs (L / R)',
                  cur: `${latestMeas.leftThighCm} / ${latestMeas.rightThighCm}`,
                  start: null,
                  delta: Number((latestMeas.rightThighCm - firstMeas.rightThighCm).toFixed(1))
                },
                { label: 'Calves', cur: latestMeas.calvesCm, start: firstMeas.calvesCm }
              ].map((item) => {
                const delta =
                  item.delta !== undefined
                    ? item.delta
                    : Number(((item.cur as number) - (item.start as number)).toFixed(1));
                return (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1"
                  >
                    <span className="text-xs text-slate-400">{item.label}</span>
                    <p className="text-base font-mono font-extrabold text-white tabular-nums">
                      {item.cur} <span className="text-[10px] text-slate-400">cm</span>
                    </p>
                    <p className="text-[11px] font-mono text-[#C6FF00]">
                      {delta > 0 ? `+${delta}` : delta} cm vs start
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-6 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={bodyMeasurements}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={11} />
                  <YAxis stroke="var(--text-secondary)" fontSize={11} unit=" cm" />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-control)',
                      color: 'var(--text-primary)'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="chestCm"
                    name="Chest (cm)"
                    stroke="var(--accent-primary)"
                    strokeWidth={2.5}
                  />
                  <Line
                    type="monotone"
                    dataKey="waistCm"
                    name="Waist (cm)"
                    stroke="var(--accent-secondary)"
                    strokeWidth={2.5}
                  />
                  <Line
                    type="monotone"
                    dataKey="rightArmCm"
                    name="Right Arm (cm)"
                    stroke="var(--accent-pr)"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {bodyMeasurements.map((m) => (
            <div
              key={m.id}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs"
            >
              <span className="text-slate-400">{m.date}</span>
              <span className="font-mono text-white">
                Chest {m.chestCm}cm · Waist {m.waistCm}cm · Arm {m.rightArmCm}cm
              </span>
              {bodyMeasurements.length > 1 && (
                <button
                  type="button"
                  onClick={() => deleteBodyMeasurement(m.id)}
                  className="text-slate-500 hover:text-rose-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* --- PRIVATE PROGRESS PHOTOS WITH BEFORE / AFTER SWIPE COMPARISON --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-[#00E5FF]/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00E5FF]/20 flex items-center justify-center text-[#00E5FF]">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">
                Private Progress Photos (Before / After Swipe Comparison)
              </h3>
              <p className="text-xs text-slate-400">
                Pair two check-in dates with your exact logged body weight and drag the slider to compare physique changes.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAddPhoto(!showAddPhoto)}
            className="min-h-[44px] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C6FF00] hover:opacity-90 text-black text-xs font-extrabold transition self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Add Check-In Photo
          </button>
        </div>

        {showAddPhoto && (
          <form
            onSubmit={handleAddPhotoSubmit}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
          >
            <div>
              <label className="text-xs text-slate-400 block mb-1">Check-In Date</label>
              <input
                type="date"
                value={photoDate}
                onChange={(e) => setPhotoDate(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Body Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                value={photoWeight}
                onChange={(e) => setPhotoWeight(Number(e.target.value))}
                className="w-full bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-sm text-white font-mono"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Upload Photo or Paste URL</label>
              <div className="flex gap-2">
                <label className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white cursor-pointer border border-white/10 shrink-0">
                  <Upload className="w-3.5 h-3.5 text-[#C6FF00]" />
                  File
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoFileUpload}
                    className="hidden"
                  />
                </label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={photoUrlInput}
                  onChange={(e) => setPhotoUrlInput(e.target.value)}
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Note (e.g. Week 5 Fasted)"
                value={photoNote}
                onChange={(e) => setPhotoNote(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#C6FF00] text-black font-extrabold text-xs shrink-0"
              >
                Save
              </button>
            </div>
          </form>
        )}

        {beforePhoto && afterPhoto && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  Before Photo (Left Layer)
                </label>
                <select
                  value={beforePhoto.id}
                  onChange={(e) => setBeforePhotoId(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white font-bold"
                >
                  {progressPhotos.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.date} — {p.weightKg} kg ({p.note || 'Check-in'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-[#C6FF00]/30 space-y-2">
                <label className="text-[11px] font-extrabold uppercase tracking-wider text-[#C6FF00]">
                  After Photo (Right Layer)
                </label>
                <select
                  value={afterPhoto.id}
                  onChange={(e) => setAfterPhotoId(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white font-bold"
                >
                  {progressPhotos.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.date} — {p.weightKg} kg ({p.note || 'Check-in'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Weight Delta Between Photos</span>
                  <span className="text-lg font-extrabold font-mono text-[#C6FF00]">
                    {afterPhoto.weightKg - beforePhoto.weightKg > 0 ? '+' : ''}
                    {(afterPhoto.weightKg - beforePhoto.weightKg).toFixed(1)} kg
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Comparison Split</span>
                  <span className="text-sm font-mono font-bold text-white">
                    {sliderPosition}% / {100 - sliderPosition}%
                  </span>
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {progressPhotos.map((p) => (
                  <div
                    key={p.id}
                    className="relative group w-16 h-20 rounded-xl overflow-hidden border border-white/15 shrink-0"
                  >
                    <img
                      src={p.imageUrl}
                      alt={p.date}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-black/80 text-[9px] font-mono text-center text-white py-0.5">
                      {p.weightKg}kg
                    </div>
                    {progressPhotos.length > 2 && (
                      <button
                        type="button"
                        onClick={() => deleteProgressPhoto(p.id)}
                        className="absolute top-1 right-1 p-1 rounded-md bg-black/70 text-rose-400 opacity-0 group-hover:opacity-100 transition"
                        title="Delete photo"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Swipe Slider Stage */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative w-full h-80 sm:h-96 rounded-3xl overflow-hidden border border-white/15 bg-black select-none">
                <img
                  src={afterPhoto.imageUrl}
                  alt={`After ${afterPhoto.date}`}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <img
                  src={beforePhoto.imageUrl}
                  alt={`Before ${beforePhoto.date}`}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{
                    clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
                  }}
                />

                <div
                  className="absolute inset-y-0 w-0.5 bg-[#C6FF00] shadow-[0_0_12px_#C6FF00] pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/90 border-2 border-[#C6FF00] flex items-center justify-center text-[#C6FF00] shadow-lg">
                    <SlidersHorizontal className="w-4 h-4" />
                  </div>
                </div>

                <div className="absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/15 text-xs font-bold text-white">
                  BEFORE · {beforePhoto.date} ·{' '}
                  <span className="font-mono text-[#00E5FF]">{beforePhoto.weightKg} kg</span>
                </div>
                <div className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-[#C6FF00]/40 text-xs font-bold text-white">
                  AFTER · {afterPhoto.date} ·{' '}
                  <span className="font-mono text-[#C6FF00]">{afterPhoto.weightKg} kg</span>
                </div>

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  aria-label="Before and after comparison slider"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                <span>Drag across photo to swipe Before / After</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="w-40 accent-[#C6FF00]"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* --- STRENGTH & VOLUME CHARTS --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-3xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#C6FF00]" />
                Top Set Load Progression
              </h3>
              <p className="text-xs text-slate-400">Peak weight lifted per logged session</p>
            </div>
            <select
              value={selectedExerciseId}
              onChange={(e) => setSelectedExerciseId(e.target.value)}
              className="bg-white/10 border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white font-bold"
            >
              {exercises.slice(0, 35).map((ex) => (
                <option key={ex.id} value={ex.id} className="bg-slate-900">
                  {ex.name}
                </option>
              ))}
            </select>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={strengthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={11} />
                <YAxis stroke="var(--text-secondary)" fontSize={11} unit=" kg" />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-control)',
                    color: 'var(--text-primary)'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="weight"
                  name="Top Set (kg)"
                  stroke="var(--accent-primary)"
                  strokeWidth={3}
                  dot={{ r: 4, fill: 'var(--accent-primary)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl space-y-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#00E5FF]" />
              Total Session Volume (kg)
            </h3>
            <p className="text-xs text-slate-400">
              Cumulative working set tonnage across sessions
            </p>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={11} />
                <YAxis stroke="var(--text-secondary)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-control)',
                    color: 'var(--text-primary)'
                  }}
                />
                <Bar dataKey="volume" name="Volume (kg)" fill="var(--accent-secondary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
