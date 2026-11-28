import exerciseGifsManifest from './exercise-gifs.json';
import { Exercise, MuscleGroup, Equipment } from '../types/forma';

export interface ExerciseGifRecord {
  slug: string;
  name: string;
  media_id: string;
  localGif: string;
  cdnFallback: string;
  targetMuscle: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: Equipment;
  instructions: string[];
}

const manifestMap = exerciseGifsManifest as Record<string, ExerciseGifRecord>;

export function getExerciseMedia(exerciseId: string): ExerciseGifRecord {
  const found = manifestMap[exerciseId];
  if (found) return found;

  // Fallback lookup by normalized slug
  const norm = exerciseId.toLowerCase().trim();
  if (manifestMap[norm]) return manifestMap[norm];

  return {
    slug: exerciseId,
    name: exerciseId.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    media_id: '0025',
    localGif: `/exercises/gifs/barbell-bench-press.gif`,
    cdnFallback: 'https://cdn.jsdelivr.net/gh/Johnson-Jia/exercises-dataset@main/media/0025.gif',
    targetMuscle: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Barbell',
    instructions: [
      'Maintain a stable torso and controlled eccentric tempo.',
      'Drive forcefully through the concentric phase.',
      'Breathe out during peak exertion.'
    ]
  };
}

export function getAllBundledExercises(baseExercises: Exercise[]): Exercise[] {
  const map = new Map<string, Exercise>();

  // First insert curated base exercises enriched with localGif and cdnFallback
  for (const ex of baseExercises) {
    const gifInfo = manifestMap[ex.id];
    map.set(ex.id, {
      ...ex,
      localGif: gifInfo?.localGif || `/exercises/gifs/${ex.id}.gif`,
      cdnFallback: gifInfo?.cdnFallback,
      secondaryMuscles: ex.secondaryMuscles?.length ? ex.secondaryMuscles : (gifInfo?.secondaryMuscles || []),
      instructions: ex.instructions?.length > 1 ? ex.instructions : (gifInfo?.instructions || ex.instructions)
    });
  }

  // Then add all remaining exercises from the 139-exercise Johnson-Jia manifest
  for (const [slug, rec] of Object.entries(manifestMap)) {
    if (!map.has(slug)) {
      map.set(slug, {
        id: slug,
        name: rec.name,
        muscleGroup: rec.targetMuscle as MuscleGroup,
        secondaryMuscles: (rec.secondaryMuscles || []) as MuscleGroup[],
        equipment: (rec.equipment || 'Barbell') as Equipment,
        difficulty: 'Intermediate',
        instructions: rec.instructions || ['Execute movement with controlled tempo and full range of motion.'],
        breathingCue: 'Inhale on the eccentric phase, exhale forcefully through peak contraction.',
        commonMistakes: ['Using excessive momentum instead of target muscle control.', 'Cutting range of motion short.'],
        defaultSets: 3,
        defaultReps: '10-12',
        recommendedRestSeconds: 90,
        localGif: rec.localGif,
        cdnFallback: rec.cdnFallback,
        mediaUrl: rec.localGif
      });
    }
  }

  return Array.from(map.values());
}
