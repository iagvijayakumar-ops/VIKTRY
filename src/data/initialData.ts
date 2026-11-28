import { Exercise, WorkoutDay, UserProfile, WorkoutSession, CardioSession, BodyMetric } from '../types/forma';

export const INITIAL_USER_PROFILE: UserProfile = {
  id: 'viktry-user-01',
  displayName: 'Vijayakumar',
  email: 'iagvijayakumar@gmail.com',
  avatarUrl:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none"><rect width="120" height="120" rx="28" fill="%230B0E17"/><path d="M24 28L60 96L96 28H78L60 64L42 28H24Z" fill="%23C6FF00"/><path d="M49 28L60 50L71 28H49Z" fill="%2300E5FF"/></svg>',
  age: 26,
  heightCm: 178,
  startingWeightKg: 78.5,
  fitnessLevel: 'Intermediate',
  primaryGoal: 'Hypertrophy',
  unitSystem: 'kg',
  dailyHydrationTargetMl: 3000,
  dailyCardioTargetMinutes: 30,
  createdAt: '2026-01-01',
};

export const MASTER_EXERCISES: Exercise[] = [
  // --- CHEST & TRICEPS & ABS ---
  {
    id: 'barbell-bench-press',
    name: 'Barbell Bench Press',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    instructions: [
      'Lie back on a flat bench with eyes under the bar. Grip slightly wider than shoulder-width.',
      'Unrack the bar and position it over your chest with arms fully extended.',
      'Lower the bar controllably to mid-chest while tucking elbows at roughly a 45-degree angle.',
      'Press the bar powerfully back up to starting position, driving feet into the floor.'
    ],
    breathingCue: 'Inhale as you lower the bar to your chest, exhale forcefully as you press upward.',
    commonMistakes: [
      'Bouncing the bar off the ribcage.',
      'Flaring elbows out to 90 degrees, stressing the rotator cuffs.',
      'Lifting hips off the bench during heavy exertion.'
    ],
    defaultSets: 3,
    defaultReps: '8-10',
    recommendedRestSeconds: 120,
    mediaUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=400&fit=crop'
  },
  {
    id: 'incline-dumbbell-press',
    name: 'Incline Dumbbell Press',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Shoulders', 'Triceps'],
    equipment: 'Dumbbell',
    difficulty: 'Intermediate',
    instructions: [
      'Set an incline bench to 30-45 degrees. Hold dumbbells at shoulder level with palms facing forward.',
      'Press the dumbbells upward and slightly inward until arms are extended overhead.',
      'Lower the dumbbells slowly in a controlled arc until you feel a stretch in your upper chest.'
    ],
    breathingCue: 'Inhale on the descent, exhale on the press.',
    commonMistakes: ['Setting the bench too steep (turning it into a shoulder press).', 'Dropping elbows too low.'],
    defaultSets: 3,
    defaultReps: '10-12',
    recommendedRestSeconds: 90,
    mediaUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop'
  },
  {
    id: 'pec-deck-fly',
    name: 'Pec Deck Fly',
    muscleGroup: 'Chest',
    equipment: 'Machine',
    difficulty: 'Beginner',
    instructions: [
      'Sit on the machine with your back flat against the pad. Place forearms against the pads.',
      'Bring the handles together in a hugging motion, squeezing your pectoral muscles at peak contraction.',
      'Return slowly to the starting position without letting the weights touch.'
    ],
    breathingCue: 'Exhale during the squeeze, inhale on the opening stretch.',
    commonMistakes: ['Using momentum to swing weights.', 'Bending wrists backward.'],
    defaultSets: 3,
    defaultReps: '12',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&h=400&fit=crop'
  },
  {
    id: 'cable-triceps-pushdown',
    name: 'Cable Triceps Pushdown',
    muscleGroup: 'Triceps',
    equipment: 'Cable',
    difficulty: 'Beginner',
    instructions: [
      'Attach a straight or rope handle to a high pulley. Grip with palms facing down.',
      'Keep your upper arms locked by your sides and push the bar down until arms are fully locked.',
      'Return to 90 degrees with control.'
    ],
    breathingCue: 'Exhale on pushdown, inhale on return.',
    commonMistakes: ['Allowing elbows to drift forward.', 'Using bodyweight to press down.'],
    defaultSets: 3,
    defaultReps: '12',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&h=400&fit=crop'
  },
  {
    id: 'overhead-triceps-extension',
    name: 'Overhead Triceps Extension',
    muscleGroup: 'Triceps',
    equipment: 'Cable',
    difficulty: 'Intermediate',
    instructions: [
      'Set cable pulley at chest height with rope attachment. Face away from machine.',
      'Step forward with arms extended overhead holding the rope behind your head.',
      'Extend forearms forward and upward until arms are straight.'
    ],
    breathingCue: 'Exhale as you press overhead, inhale as you bend elbows.',
    commonMistakes: ['Flaring elbows wide apart.'],
    defaultSets: 2,
    defaultReps: '12',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop'
  },
  {
    id: 'cable-crunch',
    name: 'Cable Crunch',
    muscleGroup: 'Abs',
    equipment: 'Cable',
    difficulty: 'Intermediate',
    instructions: [
      'Attach a rope to a high pulley. Kneel facing the machine and hold rope beside your neck.',
      'Crunch your torso downward toward your knees, curling your spine.',
      'Return to starting position with control.'
    ],
    breathingCue: 'Exhale forcefully as you crunch down, inhale as you rise.',
    commonMistakes: ['Using hip flexors instead of abdominals to pull down.'],
    defaultSets: 3,
    defaultReps: '15',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop'
  },
  {
    id: 'hanging-knee-raises',
    name: 'Hanging Knee Raises',
    muscleGroup: 'Abs',
    equipment: 'Bodyweight',
    difficulty: 'Intermediate',
    instructions: [
      'Hang from a pull-up bar with an overhand grip, shoulders engaged.',
      'Raise your knees toward your chest by flexing your pelvis and lower abs.',
      'Lower legs back down with zero swing.'
    ],
    breathingCue: 'Exhale on knee lift, inhale on descent.',
    commonMistakes: ['Swinging body back and forth for momentum.'],
    defaultSets: 3,
    defaultReps: '12',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=600&h=400&fit=crop'
  },

  // --- BACK & BICEPS ---
  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Machine',
    difficulty: 'Beginner',
    instructions: [
      'Sit at pulldown station with thighs secured under pads. Grasp bar wide.',
      'Pull the bar down toward your upper chest while driving elbows down and back.',
      'Return smoothly to the top with arms extended.'
    ],
    breathingCue: 'Exhale as you pull down, inhale as the bar rises.',
    commonMistakes: ['Pulling the bar behind the neck.', 'Leaning too far back.'],
    defaultSets: 3,
    defaultReps: '10',
    recommendedRestSeconds: 90,
    mediaUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&h=400&fit=crop'
  },
  {
    id: 'seated-cable-row',
    name: 'Seated Cable Row',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Cable',
    difficulty: 'Beginner',
    instructions: [
      'Sit on bench with feet on footplates. Grab handle with slight bend in knees.',
      'Pull handle toward lower abdomen, squeezing shoulder blades together.',
      'Extend arms forward with control, allowing a slight stretch in the lats.'
    ],
    breathingCue: 'Exhale on the pull, inhale on the release.',
    commonMistakes: ['Rounding lower back forward.', 'Jerkily pulling with momentum.'],
    defaultSets: 3,
    defaultReps: '10-12',
    recommendedRestSeconds: 90,
    mediaUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&h=400&fit=crop'
  },
  {
    id: 'chest-supported-row',
    name: 'Chest-Supported Row',
    muscleGroup: 'Back',
    equipment: 'Machine',
    difficulty: 'Intermediate',
    instructions: [
      'Lie face down on an incline bench or chest-supported machine with dumbbells or handles.',
      'Row the weight upward by driving elbows back, keeping chest glued to the pad.',
      'Lower with control.'
    ],
    breathingCue: 'Exhale on the pull, inhale on descent.',
    commonMistakes: ['Lifting chest off the pad.'],
    defaultSets: 3,
    defaultReps: '10',
    recommendedRestSeconds: 90,
    mediaUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=400&fit=crop'
  },
  {
    id: 'face-pulls',
    name: 'Face Pulls',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Back'],
    equipment: 'Cable',
    difficulty: 'Beginner',
    instructions: [
      'Attach rope to cable at upper head height. Grip rope with thumbs pointing back.',
      'Pull rope toward your face, separating hands and high-fiving the wall behind you with elbows high.',
      'Return to start with control.'
    ],
    breathingCue: 'Exhale on pull, inhale on return.',
    commonMistakes: ['Using too much weight and turning it into a row.'],
    defaultSets: 2,
    defaultReps: '15',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop'
  },
  {
    id: 'dumbbell-bicep-curls',
    name: 'Dumbbell Bicep Curls',
    muscleGroup: 'Biceps',
    equipment: 'Dumbbell',
    difficulty: 'Beginner',
    instructions: [
      'Stand tall holding dumbbells with palms facing forward.',
      'Keeping elbows pinned to your sides, curl weights toward shoulders.',
      'Lower slowly to full extension.'
    ],
    breathingCue: 'Exhale on curl, inhale on descent.',
    commonMistakes: ['Swinging elbows forward during curl.'],
    defaultSets: 3,
    defaultReps: '12',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=400&fit=crop'
  },
  {
    id: 'hammer-curls',
    name: 'Hammer Curls',
    muscleGroup: 'Biceps',
    secondaryMuscles: ['Forearms'],
    equipment: 'Dumbbell',
    difficulty: 'Beginner',
    instructions: [
      'Hold dumbbells with neutral grip (palms facing each other).',
      'Curl weights upward without rotating wrists.',
      'Lower with control.'
    ],
    breathingCue: 'Exhale on lift, inhale on lowering.',
    commonMistakes: ['Swinging torso.'],
    defaultSets: 3,
    defaultReps: '12',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop'
  },

  // --- LEGS & ABS ---
  {
    id: 'barbell-squat',
    name: 'Barbell Squat',
    muscleGroup: 'Quadriceps',
    secondaryMuscles: ['Glutes', 'Hamstrings', 'Abs'],
    equipment: 'Barbell',
    difficulty: 'Advanced',
    instructions: [
      'Position barbell across upper traps. Unrack and step back with shoulder-width stance.',
      'Inhale, brace core, and descend by breaking at hips and knees simultaneously.',
      'Squat until thighs are parallel to floor, then drive through mid-foot to stand.'
    ],
    breathingCue: 'Inhale and brace deeply before descending, exhale as you lock out at top.',
    commonMistakes: ['Knees collapsing inward (valgus).', 'Lifting heels off floor.'],
    defaultSets: 3,
    defaultReps: '8-10',
    recommendedRestSeconds: 150,
    mediaUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&h=400&fit=crop'
  },
  {
    id: 'leg-press',
    name: 'Leg Press',
    muscleGroup: 'Quadriceps',
    secondaryMuscles: ['Glutes'],
    equipment: 'Machine',
    difficulty: 'Beginner',
    instructions: [
      'Sit on leg press machine with feet shoulder-width on platform.',
      'Release safety handles and lower platform until knees form a 90-degree angle.',
      'Press platform back up without locking knees completely.'
    ],
    breathingCue: 'Exhale on the press, inhale on descent.',
    commonMistakes: ['Lowering weight too far causing lower back to round off pad.'],
    defaultSets: 3,
    defaultReps: '12',
    recommendedRestSeconds: 120,
    mediaUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop'
  },
  {
    id: 'romanian-deadlift',
    name: 'Romanian Deadlift',
    muscleGroup: 'Hamstrings',
    secondaryMuscles: ['Glutes', 'Back'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    instructions: [
      'Hold barbell at hip level with overhand grip. Stand with feet hip-width apart.',
      'Hinge at hips, pushing glutes backward while keeping bar close to shins with slight knee bend.',
      'Lower until you feel a deep stretch in hamstrings, then drive hips forward to return.'
    ],
    breathingCue: 'Inhale on the hinge down, exhale on hip thrust up.',
    commonMistakes: ['Rounding the lower back.', 'Squatting down instead of hinging.'],
    defaultSets: 3,
    defaultReps: '10',
    recommendedRestSeconds: 120,
    mediaUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=400&fit=crop'
  },
  {
    id: 'leg-extension',
    name: 'Leg Extension',
    muscleGroup: 'Quadriceps',
    equipment: 'Machine',
    difficulty: 'Beginner',
    instructions: [
      'Sit on machine with pad against lower shins. Adjust backrest.',
      'Extend legs upward until fully straight, contracting quads at top.',
      'Lower with control.'
    ],
    breathingCue: 'Exhale on extension, inhale on return.',
    commonMistakes: ['Using explosive momentum.'],
    defaultSets: 2,
    defaultReps: '12',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&h=400&fit=crop'
  },
  {
    id: 'leg-curl',
    name: 'Leg Curl',
    muscleGroup: 'Hamstrings',
    equipment: 'Machine',
    difficulty: 'Beginner',
    instructions: [
      'Lie face down on machine with pad against lower calves.',
      'Curl legs upward toward glutes, flexing hamstrings.',
      'Lower slowly to starting position.'
    ],
    breathingCue: 'Exhale on curl, inhale on return.',
    commonMistakes: ['Lifting hips off bench during curl.'],
    defaultSets: 2,
    defaultReps: '12',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&h=400&fit=crop'
  },
  {
    id: 'standing-calf-raises',
    name: 'Standing Calf Raises',
    muscleGroup: 'Calves',
    equipment: 'Machine',
    difficulty: 'Beginner',
    instructions: [
      'Place balls of feet on edge of calf block with heels hanging off.',
      'Raise heels as high as possible, pausing at peak contraction.',
      'Lower heels below block level to achieve full stretch.'
    ],
    breathingCue: 'Exhale on rise, inhale on stretch.',
    commonMistakes: ['Bouncing out of the bottom position.'],
    defaultSets: 3,
    defaultReps: '15',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop'
  },
  {
    id: 'plank',
    name: 'Plank',
    muscleGroup: 'Abs',
    equipment: 'Bodyweight',
    difficulty: 'Beginner',
    instructions: [
      'Support body on forearms and toes in a straight line from head to heels.',
      'Engage core, glutes, and quadriceps tightly.',
      'Hold position without letting hips sag.'
    ],
    breathingCue: 'Take steady, deep diaphragmatic breaths throughout.',
    commonMistakes: ['Allowing hips to drop toward floor.'],
    defaultSets: 3,
    defaultReps: '45s',
    recommendedRestSeconds: 60,
    mediaUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop'
  },

  // --- ADDITIONAL EXERCISES FOR FRIDAY, SATURDAY, SUNDAY ---
  {
    id: 'machine-chest-press',
    name: 'Machine Chest Press',
    muscleGroup: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    equipment: 'Machine',
    difficulty: 'Beginner',
    instructions: ['Sit in machine, press handles forward until arms extended, return with control.'],
    breathingCue: 'Exhale on push, inhale on return.',
    commonMistakes: ['Arching back excessively.'],
    defaultSets: 3,
    defaultReps: '10',
    recommendedRestSeconds: 90
  },
  {
    id: 'cable-chest-fly',
    name: 'Cable Chest Fly',
    muscleGroup: 'Chest',
    equipment: 'Cable',
    difficulty: 'Intermediate',
    instructions: ['Set pulleys at chest height, bring handles together in hugging motion.'],
    breathingCue: 'Exhale on squeeze.',
    commonMistakes: ['Bending elbows too much.'],
    defaultSets: 2,
    defaultReps: '12-15',
    recommendedRestSeconds: 60
  },
  {
    id: 'seated-shoulder-press',
    name: 'Seated Shoulder Press',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Triceps'],
    equipment: 'Dumbbell',
    difficulty: 'Intermediate',
    instructions: ['Press dumbbells overhead from shoulder height, lower slowly.'],
    breathingCue: 'Exhale up, inhale down.',
    commonMistakes: ['Arching lower back.'],
    defaultSets: 3,
    defaultReps: '10',
    recommendedRestSeconds: 90
  },
  {
    id: 'dumbbell-lateral-raises',
    name: 'Dumbbell Lateral Raises',
    muscleGroup: 'Shoulders',
    equipment: 'Dumbbell',
    difficulty: 'Beginner',
    instructions: ['Raise dumbbells out to sides until parallel to floor with slight elbow bend.'],
    breathingCue: 'Exhale up, inhale down.',
    commonMistakes: ['Using momentum to swing weights.'],
    defaultSets: 3,
    defaultReps: '15',
    recommendedRestSeconds: 60
  },
  {
    id: 'reverse-pec-deck',
    name: 'Reverse Pec Deck',
    muscleGroup: 'Shoulders',
    secondaryMuscles: ['Back'],
    equipment: 'Machine',
    difficulty: 'Beginner',
    instructions: ['Face machine, push handles backward and squeeze rear delts.'],
    breathingCue: 'Exhale on rear pull.',
    commonMistakes: ['Using biceps instead of rear delts.'],
    defaultSets: 2,
    defaultReps: '15',
    recommendedRestSeconds: 60
  },
  {
    id: 'assisted-pull-ups',
    name: 'Assisted Pull-ups',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Machine',
    difficulty: 'Beginner',
    instructions: ['Kneel on machine pad and pull chest up to bar.'],
    breathingCue: 'Exhale on pull up.',
    commonMistakes: ['Not achieving full extension at bottom.'],
    defaultSets: 3,
    defaultReps: '8-10',
    recommendedRestSeconds: 90
  },
  {
    id: 'one-arm-dumbbell-row',
    name: 'One-arm Dumbbell Row',
    muscleGroup: 'Back',
    secondaryMuscles: ['Biceps'],
    equipment: 'Dumbbell',
    difficulty: 'Intermediate',
    instructions: ['Kneel on bench with one hand and knee, pull dumbbell to hip.'],
    breathingCue: 'Exhale on pull.',
    commonMistakes: ['Rotating torso excessively.'],
    defaultSets: 3,
    defaultReps: '10',
    recommendedRestSeconds: 90
  },
  {
    id: 'straight-arm-pulldown',
    name: 'Straight-arm Pulldown',
    muscleGroup: 'Back',
    equipment: 'Cable',
    difficulty: 'Beginner',
    instructions: ['Keep arms straight and press bar down to thighs using lats.'],
    breathingCue: 'Exhale down.',
    commonMistakes: ['Bending elbows during pull.'],
    defaultSets: 2,
    defaultReps: '12',
    recommendedRestSeconds: 60
  },
  {
    id: 'ez-bar-bicep-curl',
    name: 'EZ-bar Bicep Curl',
    muscleGroup: 'Biceps',
    equipment: 'EZ-Bar',
    difficulty: 'Beginner',
    instructions: ['Curl EZ-bar toward shoulders, keeping elbows locked by ribs.'],
    breathingCue: 'Exhale up.',
    commonMistakes: ['Swinging hips.'],
    defaultSets: 3,
    defaultReps: '10',
    recommendedRestSeconds: 60
  },
  {
    id: 'incline-dumbbell-curl',
    name: 'Incline Dumbbell Curl',
    muscleGroup: 'Biceps',
    equipment: 'Dumbbell',
    difficulty: 'Intermediate',
    instructions: ['Sit on incline bench and curl dumbbells with arms hanging behind torso.'],
    breathingCue: 'Exhale up.',
    commonMistakes: ['Moving elbows forward.'],
    defaultSets: 2,
    defaultReps: '12',
    recommendedRestSeconds: 60
  },
  {
    id: 'rope-triceps-pushdown',
    name: 'Rope Triceps Pushdown',
    muscleGroup: 'Triceps',
    equipment: 'Cable',
    difficulty: 'Beginner',
    instructions: ['Push rope down and flare ends apart at bottom for peak contraction.'],
    breathingCue: 'Exhale down.',
    commonMistakes: ['Allowing elbows to drift.'],
    defaultSets: 3,
    defaultReps: '12',
    recommendedRestSeconds: 60
  },
  {
    id: 'overhead-cable-extension',
    name: 'Overhead Cable Extension',
    muscleGroup: 'Triceps',
    equipment: 'Cable',
    difficulty: 'Intermediate',
    instructions: ['Press rope overhead facing away from cable.'],
    breathingCue: 'Exhale up.',
    commonMistakes: ['Flaring elbows.'],
    defaultSets: 2,
    defaultReps: '12',
    recommendedRestSeconds: 60
  },
  {
    id: 'hack-squat',
    name: 'Hack Squat',
    muscleGroup: 'Quadriceps',
    secondaryMuscles: ['Glutes'],
    equipment: 'Machine',
    difficulty: 'Intermediate',
    instructions: ['Position shoulders under pads and squat down on hack squat sled.'],
    breathingCue: 'Inhale down, exhale up.',
    commonMistakes: ['Lifting heels off platform.'],
    defaultSets: 3,
    defaultReps: '10',
    recommendedRestSeconds: 120
  },
  {
    id: 'bulgarian-split-squat',
    name: 'Bulgarian Split Squat',
    muscleGroup: 'Quadriceps',
    secondaryMuscles: ['Glutes'],
    equipment: 'Dumbbell',
    difficulty: 'Advanced',
    instructions: ['Place rear foot on bench, lower hips until front thigh parallel.'],
    breathingCue: 'Inhale down, exhale up.',
    commonMistakes: ['Stance too short or too long.'],
    defaultSets: 2,
    defaultReps: '10 per leg',
    recommendedRestSeconds: 90
  },
  {
    id: 'seated-leg-curl',
    name: 'Seated Leg Curl',
    muscleGroup: 'Hamstrings',
    equipment: 'Machine',
    difficulty: 'Beginner',
    instructions: ['Sit on machine and curl legs downward.'],
    breathingCue: 'Exhale on curl.',
    commonMistakes: ['Allowing thighs to lift off pad.'],
    defaultSets: 3,
    defaultReps: '12',
    recommendedRestSeconds: 60
  },
  {
    id: 'hip-thrust',
    name: 'Hip Thrust',
    muscleGroup: 'Glutes',
    secondaryMuscles: ['Hamstrings'],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    instructions: ['Upper back against bench, barbell across hips, thrust hips upward.'],
    breathingCue: 'Exhale on thrust.',
    commonMistakes: ['Hyperextending lower back at top.'],
    defaultSets: 3,
    defaultReps: '10',
    recommendedRestSeconds: 120
  },
  {
    id: 'reverse-crunches',
    name: 'Reverse Crunches',
    muscleGroup: 'Abs',
    equipment: 'Bodyweight',
    difficulty: 'Beginner',
    instructions: ['Lie on back and curl hips toward chest.'],
    breathingCue: 'Exhale on curl.',
    commonMistakes: ['Using momentum.'],
    defaultSets: 3,
    defaultReps: '15',
    recommendedRestSeconds: 60
  }
];

export const FORMA_WORKOUT_DAYS: WorkoutDay[] = [
  {
    dayOfWeek: 'Monday',
    splitTitle: 'Rest & Recovery',
    isRestDay: true,
    description: 'Serene sapphire recovery view. Focus on mobility, hydration, and central nervous system restoration.',
    exercises: []
  },
  {
    dayOfWeek: 'Tuesday',
    splitTitle: 'Chest + Triceps + Abs',
    isRestDay: false,
    description: 'High-intensity press focus targeting pectoral hypertrophy and tricep lockout strength.',
    exercises: [
      { exerciseId: 'barbell-bench-press', sets: 3, repRange: '8-10', restSeconds: 120 },
      { exerciseId: 'incline-dumbbell-press', sets: 3, repRange: '10-12', restSeconds: 90 },
      { exerciseId: 'pec-deck-fly', sets: 3, repRange: '12', restSeconds: 60 },
      { exerciseId: 'cable-triceps-pushdown', sets: 3, repRange: '12', restSeconds: 60 },
      { exerciseId: 'overhead-triceps-extension', sets: 2, repRange: '12', restSeconds: 60 },
      { exerciseId: 'cable-crunch', sets: 3, repRange: '15', restSeconds: 60 },
      { exerciseId: 'hanging-knee-raises', sets: 3, repRange: '12', restSeconds: 60 }
    ]
  },
  {
    dayOfWeek: 'Wednesday',
    splitTitle: 'Back + Biceps',
    isRestDay: false,
    description: 'Width and thickness development for lats, rhomboids, and brachialis.',
    exercises: [
      { exerciseId: 'lat-pulldown', sets: 3, repRange: '10', restSeconds: 90 },
      { exerciseId: 'seated-cable-row', sets: 3, repRange: '10-12', restSeconds: 90 },
      { exerciseId: 'chest-supported-row', sets: 3, repRange: '10', restSeconds: 90 },
      { exerciseId: 'face-pulls', sets: 2, repRange: '15', restSeconds: 60 },
      { exerciseId: 'dumbbell-bicep-curls', sets: 3, repRange: '12', restSeconds: 60 },
      { exerciseId: 'hammer-curls', sets: 3, repRange: '12', restSeconds: 60 }
    ]
  },
  {
    dayOfWeek: 'Thursday',
    splitTitle: 'Complete Legs + Abs',
    isRestDay: false,
    description: 'Heavy compound leg development focusing on quads, posterior chain, and core rigidity.',
    exercises: [
      { exerciseId: 'barbell-squat', sets: 3, repRange: '8-10', restSeconds: 150 },
      { exerciseId: 'leg-press', sets: 3, repRange: '12', restSeconds: 120 },
      { exerciseId: 'romanian-deadlift', sets: 3, repRange: '10', restSeconds: 120 },
      { exerciseId: 'leg-extension', sets: 2, repRange: '12', restSeconds: 60 },
      { exerciseId: 'leg-curl', sets: 2, repRange: '12', restSeconds: 60 },
      { exerciseId: 'standing-calf-raises', sets: 3, repRange: '15', restSeconds: 60 },
      { exerciseId: 'plank', sets: 3, repRange: '45s', restSeconds: 60 }
    ]
  },
  {
    dayOfWeek: 'Friday',
    splitTitle: 'Chest + Shoulders',
    isRestDay: false,
    description: 'Upper push session emphasizing clavicular head of chest and lateral deltoid width.',
    exercises: [
      { exerciseId: 'incline-bench-press', sets: 3, repRange: '8-10', restSeconds: 120 },
      { exerciseId: 'machine-chest-press', sets: 3, repRange: '10', restSeconds: 90 },
      { exerciseId: 'cable-chest-fly', sets: 2, repRange: '12-15', restSeconds: 60 },
      { exerciseId: 'seated-shoulder-press', sets: 3, repRange: '10', restSeconds: 90 },
      { exerciseId: 'dumbbell-lateral-raises', sets: 3, repRange: '15', restSeconds: 60 },
      { exerciseId: 'reverse-pec-deck', sets: 2, repRange: '15', restSeconds: 60 }
    ]
  },
  {
    dayOfWeek: 'Saturday',
    splitTitle: 'Back + Full Arms',
    isRestDay: false,
    description: 'Pull volume combined with targeted bicep and tricep arm annihilation.',
    exercises: [
      { exerciseId: 'assisted-pull-ups', sets: 3, repRange: '8-10', restSeconds: 90 },
      { exerciseId: 'one-arm-dumbbell-row', sets: 3, repRange: '10', restSeconds: 90 },
      { exerciseId: 'straight-arm-pulldown', sets: 2, repRange: '12', restSeconds: 60 },
      { exerciseId: 'ez-bar-bicep-curl', sets: 3, repRange: '10', restSeconds: 60 },
      { exerciseId: 'incline-dumbbell-curl', sets: 2, repRange: '12', restSeconds: 60 },
      { exerciseId: 'rope-triceps-pushdown', sets: 3, repRange: '12', restSeconds: 60 },
      { exerciseId: 'overhead-cable-extension', sets: 2, repRange: '12', restSeconds: 60 }
    ]
  },
  {
    dayOfWeek: 'Sunday',
    splitTitle: 'Complete Legs + Abs',
    isRestDay: false,
    description: 'Machine and unilateral leg refinement paired with lower abdominal control.',
    exercises: [
      { exerciseId: 'hack-squat', sets: 3, repRange: '10', restSeconds: 120 },
      { exerciseId: 'bulgarian-split-squat', sets: 2, repRange: '10', restSeconds: 90 },
      { exerciseId: 'seated-leg-curl', sets: 3, repRange: '12', restSeconds: 60 },
      { exerciseId: 'hip-thrust', sets: 3, repRange: '10', restSeconds: 120 },
      { exerciseId: 'leg-extension', sets: 2, repRange: '12', restSeconds: 60 },
      { exerciseId: 'standing-calf-raises', sets: 3, repRange: '15', restSeconds: 60 },
      { exerciseId: 'reverse-crunches', sets: 3, repRange: '15', restSeconds: 60 }
    ]
  }
];

export const INITIAL_BODY_METRICS: BodyMetric[] = [
  { id: 'bm-1', date: '2026-11-20', weightKg: 78.5, sleepHours: 7.5, readinessScore: 4, hydrationMl: 3100 },
  { id: 'bm-2', date: '2026-11-21', weightKg: 78.4, sleepHours: 8.0, readinessScore: 5, hydrationMl: 3400 },
  { id: 'bm-3', date: '2026-11-22', weightKg: 78.6, sleepHours: 6.8, readinessScore: 3, hydrationMl: 2800 },
  { id: 'bm-4', date: '2026-11-23', weightKg: 78.3, sleepHours: 7.2, readinessScore: 4, hydrationMl: 3000 },
  { id: 'bm-5', date: '2026-11-24', weightKg: 78.2, sleepHours: 8.2, readinessScore: 5, hydrationMl: 3200 },
  { id: 'bm-6', date: '2026-11-25', weightKg: 78.1, sleepHours: 7.6, readinessScore: 4, hydrationMl: 3000 },
  { id: 'bm-7', date: '2026-11-26', weightKg: 78.0, sleepHours: 7.8, readinessScore: 4, hydrationMl: 3300 }
];

export const INITIAL_CARDIO_SESSIONS: CardioSession[] = [
  {
    id: 'cardio-1',
    userId: 'forma-user-01',
    date: '2026-11-25',
    modality: 'Treadmill Walking',
    durationSeconds: 1800,
    distanceKm: 3.2,
    speedKmh: 4.8,
    inclinePct: 4.0,
    heartRateAvg: 128,
    estimatedCalories: 210
  },
  {
    id: 'cardio-2',
    userId: 'forma-user-01',
    date: '2026-11-26',
    modality: 'Outdoor Walking',
    durationSeconds: 1800,
    distanceKm: 3.5,
    speedKmh: 5.2,
    inclinePct: 2.0,
    heartRateAvg: 132,
    estimatedCalories: 235
  }
];

export const INITIAL_WORKOUT_SESSIONS: WorkoutSession[] = [
  {
    id: 'ws-1',
    userId: 'forma-user-01',
    date: '2026-11-25',
    dayOfWeek: 'Tuesday',
    splitTitle: 'Chest + Triceps + Abs',
    startTime: Date.now() - 86400000 * 2,
    endTime: Date.now() - 86400000 * 2 + 3600000,
    durationSeconds: 3600,
    totalVolume: 4250,
    completedSetsCount: 17,
    isCompleted: true,
    exercises: [
      {
        id: 'wel-1',
        exerciseId: 'barbell-bench-press',
        exerciseName: 'Barbell Bench Press',
        muscleGroup: 'Chest',
        skipped: false,
        sets: [
          { id: 's1', setNumber: 1, type: 'W', weight: 60, reps: 10, completed: true },
          { id: 's2', setNumber: 2, type: 'N', weight: 80, reps: 9, completed: true },
          { id: 's3', setNumber: 3, type: 'N', weight: 80, reps: 8, completed: true }
        ]
      }
    ]
  }
];
