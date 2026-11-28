export interface ExerciseMediaItem {
  gifUrl: string;
  videoUrl?: string;
}

export const EXERCISE_MEDIA_MAP: Record<string, ExerciseMediaItem> = {
  'barbell-bench-press': {
    gifUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop',
    videoUrl: 'https://www.youtube.com/watch?v=gRVjAtPip0Y'
  },
  'incline-dumbbell-press': {
    gifUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop'
  },
  'pec-deck-fly': {
    gifUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=600&fit=crop'
  },
  'cable-triceps-pushdown': {
    gifUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=800&h=600&fit=crop'
  },
  'overhead-triceps-extension': {
    gifUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop'
  },
  'cable-crunch': {
    gifUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
  },
  'hanging-knee-raises': {
    gifUrl: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=800&h=600&fit=crop'
  },
  'lat-pulldown': {
    gifUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=800&h=600&fit=crop'
  },
  'seated-cable-row': {
    gifUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=600&fit=crop'
  },
  'chest-supported-row': {
    gifUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop'
  },
  'face-pulls': {
    gifUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop'
  },
  'dumbbell-bicep-curls': {
    gifUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop'
  },
  'hammer-curls': {
    gifUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop'
  },
  'barbell-squat': {
    gifUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=600&fit=crop'
  },
  'leg-press': {
    gifUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop'
  },
  'romanian-deadlift': {
    gifUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=600&fit=crop'
  },
  'leg-extension': {
    gifUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=600&fit=crop'
  },
  'leg-curl': {
    gifUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=800&h=600&fit=crop'
  },
  'standing-calf-raises': {
    gifUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop'
  },
  'plank': {
    gifUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
  }
};

export function getExerciseMedia(exerciseId: string): ExerciseMediaItem {
  return EXERCISE_MEDIA_MAP[exerciseId] || {
    gifUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop'
  };
}
