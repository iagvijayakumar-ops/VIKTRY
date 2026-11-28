import React, { useState } from 'react';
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
import { TrendingUp, Award, Calendar, Activity, Dumbbell, Trash2, Scale, Plus } from 'lucide-react';

export const ProgressAnalytics: React.FC = () => {
  const { workoutSessions, cardioSessions, bodyWeightLogs, logBodyWeight, deleteBodyWeightLog, exercises } = useFormaStore();
  const [timeRange, setTimeRange] = useState<'7D' | '30D' | '90D' | 'All'>('30D');
  const [selectedExerciseId, setSelectedExerciseId] = useState('barbell-bench-press');

  // New weight entry state
  const [newWeightDate, setNewWeightDate] = useState(new Date().toISOString().split('T')[0]);
  const [newWeightVal, setNewWeightVal] = useState(78.0);
  const [showAddWeight, setShowAddWeight] = useState(false);

  // Compute 7-day moving average for body weight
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
  const prevWeekWeight = bodyWeightLogs[Math.max(0, bodyWeightLogs.length - 7)]?.weightKg || currentWeight;
  const weightChange30D = Number((currentWeight - prevWeekWeight).toFixed(1));

  // Strength progression data
  const strengthData = workoutSessions.map((s) => {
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
  }).filter((d) => d.weight !== null).reverse();

  // Volume data
  const volumeData = workoutSessions.map((s) => ({
    date: s.date,
    volume: s.totalVolume
  })).reverse();

  const selectedExMeta = exercises.find((e) => e.id === selectedExerciseId);

  const handleAddWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    logBodyWeight(Number(newWeightVal), newWeightDate);
    setShowAddWeight(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      {/* Header & Range Filters */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">Performance Analytics</h1>
          <p className="text-sm text-slate-400 mt-1">Longitudinal body composition, strength evolution, and training volume.</p>
        </div>

        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/10">
          {(['7D', '30D', '90D', 'All'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${
                timeRange === r ? 'bg-rose-800 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* --- DEDICATED BODY WEIGHT EVOLUTION SECTION --- */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-blue-400" />
              <h3 className="text-xl font-bold text-white">Body Weight Evolution & 7-Day Moving Average</h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">Filtering out daily water fluctuations with smooth sapphire moving average.</p>
          </div>

          <button
            onClick={() => setShowAddWeight(!showAddWeight)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-xs font-bold text-blue-300 transition"
          >
            <Plus className="w-4 h-4" />
            Log Weigh-In
          </button>
        </div>

        {showAddWeight && (
          <form onSubmit={handleAddWeightSubmit} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-wrap gap-4 items-end">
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
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-xs text-white">
              Save Entry
            </button>
          </form>
        )}

        {/* Summary Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white/5">
            <p className="text-xs text-slate-400">Current Weight</p>
            <p className="text-2xl font-black text-white mt-1 tabular-nums">{currentWeight} <span className="text-xs text-slate-400 font-normal">kg</span></p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5">
            <p className="text-xs text-slate-400">7-Day Change</p>
            <p className={`text-2xl font-black mt-1 tabular-nums ${weightChange30D <= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
              {weightChange30D > 0 ? `+${weightChange30D}` : weightChange30D} <span className="text-xs text-slate-400 font-normal">kg</span>
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5">
            <p className="text-xs text-slate-400">Lowest Recorded</p>
            <p className="text-2xl font-black text-white mt-1 tabular-nums">{Math.min(...bodyWeightLogs.map(l => l.weightKg))} kg</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5">
            <p className="text-xs text-slate-400">Highest Recorded</p>
            <p className="text-2xl font-black text-white mt-1 tabular-nums">{Math.max(...bodyWeightLogs.map(l => l.weightKg))} kg</p>
          </div>
        </div>

        {/* Composed Chart */}
        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={weightDataWithMA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" stroke="#9BA3B4" fontSize={12} />
              <YAxis stroke="#9BA3B4" fontSize={12} domain={['dataMin - 1', 'dataMax + 1']} unit=" kg" />
              <Tooltip 
                contentStyle={{ background: '#14161C', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                labelStyle={{ color: '#F7E7D9' }}
              />
              <Line type="monotone" dataKey="movingAvg" name="7-Day Moving Avg" stroke="#5282E5" strokeWidth={3} dot={false} />
              <Scatter dataKey="weight" name="Daily Weigh-In" fill="#22C58B" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Expandable History List */}
        <div className="space-y-2 pt-4 border-t border-white/10">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Recent Weigh-In History</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {bodyWeightLogs.slice().reverse().map((log) => (
              <div key={log.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 text-xs">
                <span className="text-slate-300 font-mono">{log.date}</span>
                <span className="text-white font-black font-mono tabular-nums">{log.weightKg} kg</span>
                <button
                  onClick={() => deleteBodyWeightLog(log.id)}
                  className="text-slate-500 hover:text-red-400 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Grid: Strength & Volume */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strength Progression Chart */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white">Strength Progression (1RM)</h3>
              <p className="text-xs text-slate-400">{selectedExMeta ? selectedExMeta.name : 'Exercise'} Top Set Weight</p>
            </div>

            <select
              value={selectedExerciseId}
              onChange={(e) => setSelectedExerciseId(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
            >
              {exercises.map((ex) => (
                <option key={ex.id} value={ex.id} className="bg-[#14161C]">{ex.name}</option>
              ))}
            </select>
          </div>

          <div className="h-72 w-full">
            {strengthData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={strengthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="#9BA3B4" fontSize={12} />
                  <YAxis stroke="#9BA3B4" fontSize={12} unit=" kg" />
                  <Tooltip 
                    contentStyle={{ background: '#14161C', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    labelStyle={{ color: '#F7E7D9' }}
                  />
                  <Line type="monotone" dataKey="weight" stroke="#D93860" strokeWidth={3} dot={{ fill: '#D93860', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 text-sm">
                <Dumbbell className="w-8 h-8 mb-2 opacity-40" />
                No logged sets for this exercise yet.
              </div>
            )}
          </div>
        </div>

        {/* Weekly Training Volume Chart */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white">Weekly Training Volume</h3>
            <p className="text-xs text-slate-400">Total weight lifted per session (kg)</p>
          </div>

          <div className="h-72 w-full">
            {volumeData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={volumeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="#9BA3B4" fontSize={12} />
                  <YAxis stroke="#9BA3B4" fontSize={12} unit=" kg" />
                  <Tooltip 
                    contentStyle={{ background: '#14161C', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    labelStyle={{ color: '#F7E7D9' }}
                  />
                  <Bar dataKey="volume" fill="#3159A8" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 text-sm">
                <TrendingUp className="w-8 h-8 mb-2 opacity-40" />
                No volume records available.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
