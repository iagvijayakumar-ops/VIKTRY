import React, { useState } from 'react';
import { useFormaStore } from '../store/formaStore';
import { Exercise, MuscleGroup, Equipment } from '../types/forma';
import { Search, Dumbbell, Heart, ChevronRight, Plus, X, Check, Filter, Sparkles } from 'lucide-react';
import { ExerciseGifCard } from './ExerciseGifCard';
import { MuscleMap } from './MuscleMap';

export const ExerciseLibrary: React.FC = () => {
  const { 
    exercises, 
    favorites, 
    toggleFavorite, 
    availableEquipment,
    workoutDays,
    addExerciseToWorkoutDay,
    addCustomExercise
  } = useFormaStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | 'All'>('All');
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | 'All'>('All');
  const [myGymOnly, setMyGymOnly] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [addedToastId, setAddedToastId] = useState<string | null>(null);

  // Custom exercise modal
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customMuscle, setCustomMuscle] = useState<MuscleGroup>('Chest');
  const [customEquip, setCustomEquip] = useState<Equipment>('Dumbbell');
  const [customGifUrl, setCustomGifUrl] = useState('');

  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' }) as any;
  const targetDayName = todayName === 'Monday' ? 'Tuesday' : todayName;

  const muscleGroups: (MuscleGroup | 'All')[] = [
    'All', 'Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Forearms', 'Quadriceps', 'Hamstrings', 'Glutes', 'Calves', 'Abs'
  ];

  const equipmentList: (Equipment | 'All')[] = [
    'All', 'Barbell', 'Dumbbell', 'Cable', 'Machine', 'Smith Machine', 'Pull-Up Bar', 'Bodyweight', 'EZ-Bar'
  ];

  const filteredExercises = exercises.filter((ex) => {
    const matchesSearch =
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.muscleGroup.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.equipment.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMuscle = selectedMuscle === 'All' || ex.muscleGroup === selectedMuscle;
    const matchesEquip = selectedEquipment === 'All' || ex.equipment === selectedEquipment;
    const matchesMyGym = !myGymOnly || availableEquipment[ex.equipment] !== false;
    return matchesSearch && matchesMuscle && matchesEquip && matchesMyGym;
  });

  const handleAddToToday = (e: React.MouseEvent, exerciseId: string) => {
    e.stopPropagation();
    addExerciseToWorkoutDay(targetDayName, exerciseId);
    setAddedToastId(exerciseId);
    setTimeout(() => setAddedToastId(null), 2200);
  };

  const handleCreateCustomExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    const slug = `custom-${customName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    const newEx: Exercise = {
      id: slug,
      name: customName.trim(),
      muscleGroup: customMuscle,
      secondaryMuscles: [],
      equipment: customEquip,
      difficulty: 'Intermediate',
      instructions: [
        'Set up in a stable, controlled starting posture.',
        'Perform full range of motion with deliberate target muscle contraction.',
        'Return slowly along the eccentric path.'
      ],
      breathingCue: 'Exhale during concentric exertion, inhale on the return.',
      commonMistakes: ['Rushing the eccentric phase.'],
      defaultSets: 3,
      defaultReps: '10-12',
      recommendedRestSeconds: 90,
      localGif: customGifUrl.trim() || '/exercises/gifs/barbell-bench-press.gif',
      mediaUrl: customGifUrl.trim() || '/exercises/gifs/barbell-bench-press.gif'
    };
    addCustomExercise(newEx);
    setCustomName('');
    setCustomGifUrl('');
    setShowCustomModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-8">
      {/* Header, Interactive MuscleMap Filter & Search */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#C6FF00]/15 border border-[#C6FF00]/30 text-[#C6FF00] text-xs font-black">
                {exercises.length} VERIFIED ANIMATED GIFS
              </span>
              <button
                onClick={() => setShowCustomModal(true)}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/15 text-xs font-bold text-white flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5 text-[#C6FF00]" /> Custom Exercise
              </button>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Interactive Visual Exercise Library</h1>
            <p className="text-sm text-slate-400">
              Tap any muscle group directly on the anatomical body diagram or filter by your gym's available equipment.
            </p>

            {/* Search Bar & My Gym Toggle */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search 135+ exercises by name, muscle, or equipment..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#C6FF00]/60 transition outline-none"
                />
              </div>

              <button
                onClick={() => setMyGymOnly(!myGymOnly)}
                className={`px-4 py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-2 border transition whitespace-nowrap ${
                  myGymOnly
                    ? 'bg-[#C6FF00] text-black border-[#C6FF00] shadow-lg shadow-[#C6FF00]/20'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                My Gym Only
              </button>
            </div>
          </div>

          {/* Interactive Clickable MuscleMap Filter */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center">
            <div className="flex items-center justify-between w-full mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Tap Body Diagram to Filter
              </span>
              {selectedMuscle !== 'All' && (
                <button
                  onClick={() => setSelectedMuscle('All')}
                  className="text-[10px] font-bold text-[#C6FF00] hover:underline"
                >
                  Reset ({selectedMuscle})
                </button>
              )}
            </div>
            <MuscleMap
              primaryMuscle={selectedMuscle === 'All' ? [] : [selectedMuscle]}
              interactive={true}
              onSelectMuscle={(m) =>
                setSelectedMuscle((prev) => (prev === m ? 'All' : (m as MuscleGroup)))
              }
            />
          </div>
        </div>

        {/* Muscle Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {muscleGroups.map((m) => (
            <button
              key={m}
              onClick={() => setSelectedMuscle(m)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                selectedMuscle === m
                  ? 'bg-[#C6FF00] text-black shadow-md shadow-[#C6FF00]/20'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Equipment Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 border-t border-white/10 pt-4">
          {equipmentList.map((eq) => (
            <button
              key={eq}
              onClick={() => setSelectedEquipment(eq)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition ${
                selectedEquipment === eq
                  ? 'bg-[#00E5FF] text-black font-black'
                  : 'bg-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {eq}
            </button>
          ))}
        </div>
      </div>

      {/* Exercise Grid with Live Looping GIF Previews */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExercises.map((ex) => {
          const isFav = favorites.includes(ex.id);
          const isJustAdded = addedToastId === ex.id;
          return (
            <div
              key={ex.id}
              onClick={() => setSelectedExercise(ex)}
              className="glass-card p-5 rounded-3xl border border-white/10 hover:border-[#C6FF00]/50 transition cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Crisp Dark-Mode Framed GIF Stage */}
                <div className="relative">
                  <ExerciseGifCard
                    exerciseId={ex.id}
                    customMediaUrl={ex.localGif}
                    size="card"
                    showBadge={true}
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(ex.id);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md transition ${
                      isFav
                        ? 'text-[#FF3B5C] bg-black/70 border border-[#FF3B5C]/40'
                        : 'text-slate-300 bg-black/50 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-[#FF3B5C]' : ''}`} />
                  </button>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#C6FF00]/15 text-[#C6FF00] text-[11px] font-bold">
                    {ex.muscleGroup}
                  </span>
                  <span className="text-xs text-slate-400">· {ex.equipment}</span>
                </div>

                <h3 className="text-lg font-bold text-white mt-1.5 group-hover:text-[#C6FF00] transition line-clamp-1">
                  {ex.name}
                </h3>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  onClick={(e) => handleAddToToday(e, ex.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    isJustAdded
                      ? 'bg-[#C6FF00] text-black'
                      : 'bg-white/10 hover:bg-[#C6FF00] hover:text-black text-white'
                  }`}
                >
                  {isJustAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Added to {targetDayName}
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" /> Add to Today's Workout
                    </>
                  )}
                </button>

                <span className="text-xs font-semibold text-slate-400 group-hover:text-white flex items-center gap-0.5">
                  Form <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Exercise Form Coach Sheet Modal (Large GIF + MuscleMap + Instructions) */}
      {selectedExercise && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel p-6 sm:p-8 space-y-6 border border-white/20 relative">
            <button
              onClick={() => setSelectedExercise(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-slate-300 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#C6FF00]/20 text-[#C6FF00] text-xs font-black">
                  {selectedExercise.muscleGroup}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-slate-300 text-xs font-semibold">
                  {selectedExercise.equipment}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">{selectedExercise.name}</h2>
            </div>

            {/* Side-by-Side Looping GIF & Anatomical MuscleMap */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2">
                <ExerciseGifCard
                  exerciseId={selectedExercise.id}
                  customMediaUrl={selectedExercise.localGif}
                  size="lg"
                  showBadge={true}
                />
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center h-full">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Target Anatomy
                </span>
                <MuscleMap
                  primaryMuscle={selectedExercise.muscleGroup}
                  secondaryMuscles={selectedExercise.secondaryMuscles || []}
                />
              </div>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#C6FF00]">
                Step-by-Step Execution
              </h4>
              <ol className="space-y-2">
                {selectedExercise.instructions.map((step, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-slate-200 leading-relaxed">
                    <span className="font-black text-[#C6FF00] shrink-0">0{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={(e) => {
                  handleAddToToday(e, selectedExercise.id);
                  setSelectedExercise(null);
                }}
                className="flex-1 py-3.5 rounded-2xl bg-[#C6FF00] hover:bg-[#b0e000] font-black text-black text-xs transition"
              >
                + Add to {targetDayName}'s Workout
              </button>
              <button
                onClick={() => setSelectedExercise(null)}
                className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 font-bold text-white text-xs transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Exercise Upload Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
          <form
            onSubmit={handleCreateCustomExercise}
            className="w-full max-w-md rounded-3xl glass-panel p-6 sm:p-8 space-y-5 border border-white/20"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Create Custom Exercise</h3>
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="text-xs text-slate-400">Exercise Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Viking Press"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400">Target Muscle</label>
                <select
                  value={customMuscle}
                  onChange={(e) => setCustomMuscle(e.target.value as MuscleGroup)}
                  className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white"
                >
                  {muscleGroups
                    .filter((m) => m !== 'All')
                    .map((m) => (
                      <option key={m} value={m} className="bg-[#14161C]">
                        {m}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400">Equipment</label>
                <select
                  value={customEquip}
                  onChange={(e) => setCustomEquip(e.target.value as Equipment)}
                  className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white"
                >
                  {equipmentList
                    .filter((eq) => eq !== 'All')
                    .map((eq) => (
                      <option key={eq} value={eq} className="bg-[#14161C]">
                        {eq}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400">Custom GIF / Photo URL (Optional)</label>
              <input
                type="url"
                placeholder="https://..."
                value={customGifUrl}
                onChange={(e) => setCustomGifUrl(e.target.value)}
                className="w-full mt-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-[#C6FF00] font-black text-black text-xs"
            >
              Save Custom Exercise
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
