import React, { useState } from 'react';
import { useFormaStore } from '../store/formaStore';
import { Exercise, MuscleGroup, Equipment } from '../types/forma';
import { Search, Dumbbell, Heart, ChevronRight, Info, X } from 'lucide-react';

export const ExerciseLibrary: React.FC = () => {
  const { exercises, favorites, toggleFavorite } = useFormaStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | 'All'>('All');
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | 'All'>('All');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const muscleGroups: (MuscleGroup | 'All')[] = [
    'All', 'Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Quadriceps', 'Hamstrings', 'Glutes', 'Calves', 'Abs'
  ];

  const equipmentList: (Equipment | 'All')[] = [
    'All', 'Barbell', 'Dumbbell', 'Cable', 'Machine', 'Bodyweight', 'EZ-Bar'
  ];

  const filteredExercises = exercises.filter((ex) => {
    const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ex.muscleGroup.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMuscle = selectedMuscle === 'All' || ex.muscleGroup === selectedMuscle;
    const matchesEquip = selectedEquipment === 'All' || ex.equipment === selectedEquipment;
    return matchesSearch && matchesMuscle && matchesEquip;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      {/* Header & Search */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Visual Exercise Library</h1>
            <p className="text-sm text-slate-400 mt-1">Master biomechanics with structured execution guides and visual demos.</p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search exercise or muscle..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:border-rose-500/50 transition outline-none"
            />
          </div>
        </div>

        {/* Muscle Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {muscleGroups.map((m) => (
            <button
              key={m}
              onClick={() => setSelectedMuscle(m)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                selectedMuscle === m 
                  ? 'bg-rose-800 text-white shadow-md shadow-rose-950/40' 
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Equipment Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-t border-white/10 pt-4">
          {equipmentList.map((eq) => (
            <button
              key={eq}
              onClick={() => setSelectedEquipment(eq)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap transition ${
                selectedEquipment === eq 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {eq}
            </button>
          ))}
        </div>
      </div>

      {/* Exercise Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExercises.map((ex) => {
          const isFav = favorites.includes(ex.id);
          return (
            <div
              key={ex.id}
              onClick={() => setSelectedExercise(ex)}
              className="glass-card p-6 rounded-3xl border border-white/10 hover:border-rose-500/40 transition cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-slate-300 text-xs font-semibold">
                    {ex.muscleGroup}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(ex.id);
                    }}
                    className={`p-2 rounded-xl transition ${isFav ? 'text-rose-500 bg-rose-950/60' : 'text-slate-400 hover:text-white'}`}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                <h3 className="text-xl font-bold text-white mt-4 group-hover:text-rose-400 transition">
                  {ex.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Equipment: <strong className="text-slate-200">{ex.equipment}</strong> · Difficulty: <strong className="text-slate-200">{ex.difficulty}</strong>
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-rose-400">
                <span>View biomechanics guide</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Exercise Modal */}
      {selectedExercise && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel p-6 sm:p-8 space-y-6 border border-white/15 relative">
            <button
              onClick={() => setSelectedExercise(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-slate-300 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-rose-900/60 text-rose-300 text-xs font-bold">{selectedExercise.muscleGroup}</span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-slate-300 text-xs font-medium">{selectedExercise.equipment}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">{selectedExercise.name}</h2>
              <p className="text-xs text-slate-400 mt-1">Difficulty: {selectedExercise.difficulty}</p>
            </div>

            {/* Instructions */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Step-by-Step Execution</h4>
              <ol className="space-y-2">
                {selectedExercise.instructions.map((step, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-slate-200">
                    <span className="font-bold text-rose-400 shrink-0">0{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Breathing & Mistakes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="p-4 rounded-2xl bg-white/5 space-y-1">
                <p className="text-xs font-bold text-rose-400 uppercase tracking-wider">Breathing Mechanic</p>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedExercise.breathingCue}</p>
              </div>

              {selectedExercise.commonMistakes && selectedExercise.commonMistakes.length > 0 && (
                <div className="p-4 rounded-2xl bg-white/5 space-y-1">
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">Common Mistakes</p>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                    {selectedExercise.commonMistakes.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedExercise(null)}
              className="w-full py-3.5 rounded-2xl bg-rose-800 hover:bg-rose-700 font-bold text-white transition"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
