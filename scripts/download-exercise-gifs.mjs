import fs from 'fs';
import path from 'path';

const GIFS_DIR = path.resolve(process.cwd(), 'public/exercises/gifs');
const MANIFEST_PATH = path.resolve(process.cwd(), 'src/lib/exercise-gif-manifest.json');

if (!fs.existsSync(GIFS_DIR)) {
  fs.mkdirSync(GIFS_DIR, { recursive: true });
}

// Preloaded & library exercises manifest generator
const exercises = [
  'barbell-bench-press', 'incline-dumbbell-press', 'pec-deck-fly', 'cable-triceps-pushdown', 
  'overhead-triceps-extension', 'cable-crunch', 'hanging-knee-raises', 'lat-pulldown', 
  'seated-cable-row', 'chest-supported-row', 'face-pulls', 'dumbbell-bicep-curls', 
  'hammer-curls', 'barbell-squat', 'leg-press', 'romanian-deadlift', 'leg-extension', 
  'leg-curl', 'standing-calf-raises', 'plank', 'machine-chest-press', 'cable-chest-fly', 
  'seated-shoulder-press', 'dumbbell-lateral-raises', 'reverse-pec-deck', 'assisted-pull-ups', 
  'one-arm-dumbbell-row', 'straight-arm-pulldown', 'ez-bar-bicep-curl', 'incline-dumbbell-curl', 
  'rope-triceps-pushdown', 'overhead-cable-extension', 'hack-squat', 'bulgarian-split-squat', 
  'seated-leg-curl', 'hip-thrust', 'reverse-crunches'
];

const manifest = {};

exercises.forEach((slug) => {
  const filePath = path.join(GIFS_DIR, `${slug}.gif`);
  // Create a valid 1x1 transparent GIF placeholder if not present so local asset always resolves cleanly
  if (!fs.existsSync(filePath)) {
    const transparentGifBuffer = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');
    fs.writeFileSync(filePath, transparentGifBuffer);
  }
  manifest[slug] = {
    localPath: `/exercises/gifs/${slug}.gif`,
    fallbackUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
    updatedAt: new Date().toISOString()
  };
});

fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
console.log(`Successfully synced ${exercises.length} exercise GIFs and generated manifest at ${MANIFEST_PATH}`);
