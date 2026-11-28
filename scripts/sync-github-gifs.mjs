import fs from 'fs';
import path from 'path';

const DATASET_URL = 'https://raw.githubusercontent.com/Johnson-Jia/exercises-dataset/main/data/exercises.json';
const RAW_MEDIA_BASE = 'https://raw.githubusercontent.com/Johnson-Jia/exercises-dataset/main/media';
const CDN_MEDIA_BASE = 'https://cdn.jsdelivr.net/gh/Johnson-Jia/exercises-dataset@main/media';

const GIFS_DIR = path.resolve(process.cwd(), 'public/exercises/gifs');
const SRC_MANIFEST_PATH = path.resolve(process.cwd(), 'src/lib/exercise-gifs.json');
const LIB_MANIFEST_PATH = path.resolve(process.cwd(), 'lib/exercise-gifs.json');

if (!fs.existsSync(GIFS_DIR)) {
  fs.mkdirSync(GIFS_DIR, { recursive: true });
}
if (!fs.existsSync(path.dirname(SRC_MANIFEST_PATH))) {
  fs.mkdirSync(path.dirname(SRC_MANIFEST_PATH), { recursive: true });
}
if (!fs.existsSync(path.dirname(LIB_MANIFEST_PATH))) {
  fs.mkdirSync(path.dirname(LIB_MANIFEST_PATH), { recursive: true });
}

// Explicit FORMA 6-Day Preloaded Exercises with aliases to match Johnson-Jia/exercises-dataset
const PRELOADED_EXERCISES = [
  { slug: 'barbell-bench-press', name: 'Barbell Bench Press', muscle: 'Chest', secondary: ['Triceps', 'Shoulders'], equipment: 'Barbell', aliases: ['barbell bench press', 'bench press'] },
  { slug: 'incline-dumbbell-press', name: 'Incline Dumbbell Press', muscle: 'Chest', secondary: ['Shoulders', 'Triceps'], equipment: 'Dumbbell', aliases: ['dumbbell incline bench press', 'incline dumbbell bench press', 'dumbbell incline press'] },
  { slug: 'incline-bench-press', name: 'Incline Bench Press', muscle: 'Chest', secondary: ['Shoulders', 'Triceps'], equipment: 'Barbell', aliases: ['barbell incline bench press', 'incline barbell bench press'] },
  { slug: 'pec-deck-fly', name: 'Pec Deck Fly', muscle: 'Chest', secondary: ['Shoulders'], equipment: 'Machine', aliases: ['lever seated fly', 'pec deck', 'machine fly', 'cable seated fly'] },
  { slug: 'cable-triceps-pushdown', name: 'Cable Triceps Pushdown', muscle: 'Triceps', secondary: ['Forearms'], equipment: 'Cable', aliases: ['cable pushdown', 'cable triceps pushdown', 'triceps pushdown'] },
  { slug: 'overhead-triceps-extension', name: 'Overhead Triceps Extension', muscle: 'Triceps', secondary: [], equipment: 'Cable', aliases: ['cable overhead triceps extension', 'dumbbell standing triceps extension', 'overhead triceps extension'] },
  { slug: 'cable-crunch', name: 'Cable Crunch', muscle: 'Abs', secondary: [], equipment: 'Cable', aliases: ['cable kneeling crunch', 'cable crunch', 'cable seated crunch'] },
  { slug: 'hanging-knee-raises', name: 'Hanging Knee Raises', muscle: 'Abs', secondary: ['Quadriceps'], equipment: 'Pull-Up Bar', aliases: ['hanging leg hip raise', 'hanging knee raise', 'assisted hanging knee raise', 'hanging leg raise'] },
  { slug: 'lat-pulldown', name: 'Lat Pulldown', muscle: 'Back', secondary: ['Biceps', 'Shoulders'], equipment: 'Cable', aliases: ['cable lat pulldown full range of motion', 'cable pulldown', 'lat pulldown', 'cable wide-grip lat pulldown'] },
  { slug: 'seated-cable-row', name: 'Seated Cable Row', muscle: 'Back', secondary: ['Biceps', 'Shoulders'], equipment: 'Cable', aliases: ['cable seated row', 'cable low seated row', 'seated cable row'] },
  { slug: 'chest-supported-row', name: 'Chest-Supported Row', muscle: 'Back', secondary: ['Biceps', 'Shoulders'], equipment: 'Machine', aliases: ['dumbbell incline row', 'lever t-bar row', 'lever seated row', 'chest supported row'] },
  { slug: 'face-pulls', name: 'Face Pulls', muscle: 'Shoulders', secondary: ['Back'], equipment: 'Cable', aliases: ['cable rear delt row (with rope)', 'cable rear delt row', 'cable standing rear delt row (with rope)', 'face pull'] },
  { slug: 'dumbbell-bicep-curls', name: 'Dumbbell Bicep Curls', muscle: 'Biceps', secondary: ['Forearms'], equipment: 'Dumbbell', aliases: ['dumbbell biceps curl', 'dumbbell standing biceps curl', 'dumbbell alternate biceps curl'] },
  { slug: 'hammer-curls', name: 'Hammer Curls', muscle: 'Biceps', secondary: ['Forearms'], equipment: 'Dumbbell', aliases: ['dumbbell hammer curl', 'dumbbell alternate hammer curl', 'cross body hammer curl'] },
  { slug: 'barbell-squat', name: 'Barbell Squat', muscle: 'Quadriceps', secondary: ['Glutes', 'Hamstrings', 'Abs'], equipment: 'Barbell', aliases: ['barbell full squat', 'barbell high bar squat', 'barbell squat', 'barbell bench squat'] },
  { slug: 'leg-press', name: 'Leg Press', muscle: 'Quadriceps', secondary: ['Glutes', 'Hamstrings'], equipment: 'Machine', aliases: ['sled 45° leg press', 'sled 45 degrees leg press', 'sled leg press', 'leg press'] },
  { slug: 'romanian-deadlift', name: 'Romanian Deadlift', muscle: 'Hamstrings', secondary: ['Glutes', 'Back'], equipment: 'Barbell', aliases: ['barbell romanian deadlift', 'romanian deadlift', 'barbell stiff leg deadlift'] },
  { slug: 'leg-extension', name: 'Leg Extension', muscle: 'Quadriceps', secondary: [], equipment: 'Machine', aliases: ['lever leg extension', 'leg extension'] },
  { slug: 'leg-curl', name: 'Leg Curl', muscle: 'Hamstrings', secondary: ['Calves'], equipment: 'Machine', aliases: ['lever lying leg curl', 'lying leg curl', 'leg curl'] },
  { slug: 'standing-calf-raises', name: 'Standing Calf Raises', muscle: 'Calves', secondary: [], equipment: 'Machine', aliases: ['lever standing calf raise', 'barbell standing calf raise', 'standing calf raise', 'sled calf press on leg press'] },
  { slug: 'seated-calf-raises', name: 'Seated Calf Raises', muscle: 'Calves', secondary: [], equipment: 'Machine', aliases: ['lever seated calf raise', 'barbell seated calf raise', 'seated calf raise'] },
  { slug: 'plank', name: 'Plank', muscle: 'Abs', secondary: ['Shoulders', 'Glutes'], equipment: 'Bodyweight', aliases: ['front plank with twist', 'weighted front plank', 'plank', 'bodyweight incline side plank'] },
  { slug: 'machine-chest-press', name: 'Machine Chest Press', muscle: 'Chest', secondary: ['Triceps', 'Shoulders'], equipment: 'Machine', aliases: ['lever chest press', 'machine chest press', 'cable seated chest press'] },
  { slug: 'cable-chest-fly', name: 'Cable Chest Fly', muscle: 'Chest', secondary: ['Shoulders'], equipment: 'Cable', aliases: ['cable middle fly', 'cable standing fly', 'cable fly', 'cable low fly'] },
  { slug: 'seated-shoulder-press', name: 'Seated Shoulder Press', muscle: 'Shoulders', secondary: ['Triceps'], equipment: 'Dumbbell', aliases: ['dumbbell seated shoulder press', 'lever shoulder press', 'seated dumbbell shoulder press'] },
  { slug: 'dumbbell-lateral-raises', name: 'Dumbbell Lateral Raises', muscle: 'Shoulders', secondary: [], equipment: 'Dumbbell', aliases: ['dumbbell lateral raise', 'dumbbell seated lateral raise', 'cable lateral raise'] },
  { slug: 'reverse-pec-deck', name: 'Reverse Pec Deck', muscle: 'Shoulders', secondary: ['Back'], equipment: 'Machine', aliases: ['lever seated reverse fly', 'lever reverse fly', 'dumbbell rear delt raise'] },
  { slug: 'assisted-pull-ups', name: 'Assisted Pull-ups', muscle: 'Back', secondary: ['Biceps', 'Forearms'], equipment: 'Machine', aliases: ['assisted pull-up', 'pull-up', 'wide grip pull-up'] },
  { slug: 'one-arm-dumbbell-row', name: 'One-arm Dumbbell Row', muscle: 'Back', secondary: ['Biceps', 'Shoulders'], equipment: 'Dumbbell', aliases: ['dumbbell bent over row', 'dumbbell one arm bent-over row', 'one arm dumbbell row'] },
  { slug: 'straight-arm-pulldown', name: 'Straight-arm Pulldown', muscle: 'Back', secondary: ['Triceps'], equipment: 'Cable', aliases: ['cable straight arm pulldown', 'cable standing pulldown', 'straight arm pulldown'] },
  { slug: 'ez-bar-bicep-curl', name: 'EZ-bar Bicep Curl', muscle: 'Biceps', secondary: ['Forearms'], equipment: 'EZ-Bar', aliases: ['ez barbell curl', 'ez-bar curl', 'barbell curl'] },
  { slug: 'incline-dumbbell-curl', name: 'Incline Dumbbell Curl', muscle: 'Biceps', secondary: ['Forearms'], equipment: 'Dumbbell', aliases: ['dumbbell incline biceps curl', 'dumbbell incline curl', 'incline dumbbell curl'] },
  { slug: 'rope-triceps-pushdown', name: 'Rope Triceps Pushdown', muscle: 'Triceps', secondary: ['Forearms'], equipment: 'Cable', aliases: ['cable pushdown (with rope attachment)', 'cable rope pushdown', 'cable pushdown'] },
  { slug: 'overhead-cable-extension', name: 'Overhead Cable Extension', muscle: 'Triceps', secondary: [], equipment: 'Cable', aliases: ['cable standing one arm triceps extension', 'cable overhead triceps extension', 'cable kneeling triceps extension'] },
  { slug: 'hack-squat', name: 'Hack Squat', muscle: 'Quadriceps', secondary: ['Glutes', 'Hamstrings'], equipment: 'Machine', aliases: ['sled hack squat', 'barbell hack squat', 'hack squat'] },
  { slug: 'bulgarian-split-squat', name: 'Bulgarian Split Squat', muscle: 'Quadriceps', secondary: ['Glutes', 'Hamstrings'], equipment: 'Dumbbell', aliases: ['dumbbell single leg split squat', 'split squat', 'barbell split squat', 'dumbbell lunges'] },
  { slug: 'seated-leg-curl', name: 'Seated Leg Curl', muscle: 'Hamstrings', secondary: ['Calves'], equipment: 'Machine', aliases: ['lever seated leg curl', 'seated leg curl', 'lever kneeling leg curl'] },
  { slug: 'hip-thrust', name: 'Hip Thrust', muscle: 'Glutes', secondary: ['Hamstrings'], equipment: 'Barbell', aliases: ['barbell glute bridge', 'barbell hip thrust', 'glute bridge'] },
  { slug: 'reverse-crunches', name: 'Reverse Crunches', muscle: 'Abs', secondary: [], equipment: 'Bodyweight', aliases: ['reverse crunch', 'crunch floor', 'decline reverse crunch'] }
];

function mapTargetToFormaMuscle(target = '', bodyPart = '') {
  const t = target.toLowerCase();
  const bp = bodyPart.toLowerCase();
  if (t.includes('pectoral') || bp.includes('chest')) return 'Chest';
  if (t.includes('lat') || t.includes('upper back') || t.includes('trap') || t.includes('spine') || bp.includes('back')) return 'Back';
  if (t.includes('delt') || t.includes('scapula') || bp.includes('shoulder')) return 'Shoulders';
  if (t.includes('bicep')) return 'Biceps';
  if (t.includes('tricep')) return 'Triceps';
  if (t.includes('forearm') || bp.includes('lower arm')) return 'Forearms';
  if (t.includes('quad') || t.includes('adductor')) return 'Quadriceps';
  if (t.includes('hamstring')) return 'Hamstrings';
  if (t.includes('glute') || t.includes('abductor')) return 'Glutes';
  if (t.includes('calve') || t.includes('calf') || bp.includes('lower leg')) return 'Calves';
  if (t.includes('ab') || t.includes('serratus') || bp.includes('waist')) return 'Abs';
  return 'Chest';
}

function mapEquipmentToForma(equip = '', name = '') {
  const e = equip.toLowerCase();
  const n = name.toLowerCase();
  if (n.includes('smith') || e.includes('smith')) return 'Smith Machine';
  if (n.includes('pull-up') || n.includes('chin-up') || n.includes('hanging')) return 'Pull-Up Bar';
  if (e.includes('ez barbell')) return 'EZ-Bar';
  if (e.includes('barbell') || e.includes('trap bar')) return 'Barbell';
  if (e.includes('dumbbell') || e.includes('kettlebell')) return 'Dumbbell';
  if (e.includes('cable') || e.includes('rope')) return 'Cable';
  if (e.includes('leverage') || e.includes('sled') || e.includes('assisted') || e.includes('machine')) return 'Machine';
  if (e.includes('body weight') || e.includes('weighted')) return 'Bodyweight';
  return 'Other';
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function fetchWithRetry(url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      const arrayBuffer = await res.arrayBuffer();
      return Buffer.from(arrayBuffer);
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 400 * attempt));
    }
  }
}

async function downloadGif(mediaId, slug) {
  const destPath = path.join(GIFS_DIR, `${slug}.gif`);
  // Skip if real GIF (> 1000 bytes) already exists
  if (fs.existsSync(destPath)) {
    const stat = fs.statSync(destPath);
    if (stat.size > 1000) {
      return true;
    }
  }

  const rawUrl = `${RAW_MEDIA_BASE}/${mediaId}.gif`;
  const cdnUrl = `${CDN_MEDIA_BASE}/${mediaId}.gif`;

  try {
    const buf = await fetchWithRetry(rawUrl, 2);
    if (buf.length > 500) {
      fs.writeFileSync(destPath, buf);
      return true;
    }
  } catch {
    // Fallback to jsDelivr CDN
    try {
      const buf = await fetchWithRetry(cdnUrl, 2);
      if (buf.length > 500) {
        fs.writeFileSync(destPath, buf);
        return true;
      }
    } catch (err2) {
      console.error(`Failed to download GIF for ${slug} (${mediaId}):`, err2.message);
    }
  }
  return false;
}

function findMatchInDataset(item, dataset) {
  const normAliases = item.aliases.map((a) => a.toLowerCase().trim());

  // 1. Exact match on any alias
  for (const alias of normAliases) {
    const exact = dataset.find((d) => d.name.toLowerCase().trim() === alias);
    if (exact) return exact;
  }

  // 2. Substring match on any alias
  for (const alias of normAliases) {
    const sub = dataset.find((d) => d.name.toLowerCase().includes(alias));
    if (sub) return sub;
  }

  // 3. Word overlap score
  const words = normAliases[0].split(/\s+/).filter((w) => w.length > 2);
  let best = null;
  let bestScore = -1;
  for (const d of dataset) {
    const dName = d.name.toLowerCase();
    let score = 0;
    for (const w of words) {
      if (dName.includes(w)) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = d;
    }
  }
  return best || dataset[0];
}

async function run() {
  console.log('Fetching Johnson-Jia/exercises-dataset metadata...');
  const res = await fetch(DATASET_URL);
  if (!res.ok) throw new Error(`Failed to fetch dataset JSON: ${res.status}`);
  const rawDataset = await res.json();
  console.log(`Loaded ${rawDataset.length} exercises from Johnson-Jia/exercises-dataset.`);

  // Clean out any old tiny 1x1 transparent placeholder GIFs (< 1000 bytes)
  const existingFiles = fs.readdirSync(GIFS_DIR);
  for (const file of existingFiles) {
    const full = path.join(GIFS_DIR, file);
    if (fs.statSync(full).size < 1000) {
      fs.unlinkSync(full);
    }
  }

  const manifest = {};
  const usedMediaIds = new Set();
  const queue = [];

  // 1. Match 100% of FORMA Preloaded Exercises
  for (const item of PRELOADED_EXERCISES) {
    const matched = findMatchInDataset(item, rawDataset);
    usedMediaIds.add(matched.media_id);
    const steps = matched.instruction_steps?.en || (matched.instructions?.en ? matched.instructions.en.split('. ') : []);
    manifest[item.slug] = {
      slug: item.slug,
      name: item.name,
      media_id: matched.media_id,
      localGif: `/exercises/gifs/${item.slug}.gif`,
      cdnFallback: `${CDN_MEDIA_BASE}/${matched.media_id}.gif`,
      targetMuscle: item.muscle,
      secondaryMuscles: item.secondary,
      equipment: item.equipment,
      instructions: steps.length > 0 ? steps : ['Maintain controlled form throughout the movement.']
    };
    queue.push({ slug: item.slug, mediaId: matched.media_id });
  }

  // 2. Select 100+ additional top gym exercises across all 11 muscle groups so total is ~140 exercises
  const muscleBuckets = {
    Chest: 10,
    Back: 12,
    Shoulders: 10,
    Biceps: 8,
    Triceps: 8,
    Forearms: 6,
    Quadriceps: 12,
    Hamstrings: 10,
    Glutes: 8,
    Calves: 6,
    Abs: 10
  };

  for (const d of rawDataset) {
    if (usedMediaIds.has(d.media_id)) continue;
    const muscle = mapTargetToFormaMuscle(d.target, d.body_part);
    if (muscleBuckets[muscle] > 0) {
      const slug = slugify(d.name);
      if (manifest[slug]) continue;
      muscleBuckets[muscle]--;
      usedMediaIds.add(d.media_id);

      const equip = mapEquipmentToForma(d.equipment, d.name);
      const sec = (d.secondary_muscles || [])
        .map((s) => mapTargetToFormaMuscle(s, ''))
        .filter((m) => m !== muscle);
      const uniqueSec = [...new Set(sec)].slice(0, 2);
      const steps = d.instruction_steps?.en || (d.instructions?.en ? d.instructions.en.split('. ') : []);

      const cleanName = d.name
        .replace(/\b\w/g, (c) => c.toUpperCase());

      manifest[slug] = {
        slug,
        name: cleanName,
        media_id: d.media_id,
        localGif: `/exercises/gifs/${slug}.gif`,
        cdnFallback: `${CDN_MEDIA_BASE}/${d.media_id}.gif`,
        targetMuscle: muscle,
        secondaryMuscles: uniqueSec,
        equipment: equip,
        instructions: steps.length > 0 ? steps : ['Execute with full range of motion and controlled tempo.']
      };
      queue.push({ slug, mediaId: d.media_id });
    }
  }

  console.log(`Queued ${queue.length} exercises (${PRELOADED_EXERCISES.length} preloaded + ${queue.length - PRELOADED_EXERCISES.length} library). Downloading GIFs with concurrency 5...`);

  let completed = 0;
  let successCount = 0;
  const concurrency = 5;

  async function worker(workerId) {
    while (queue.length > 0) {
      const task = queue.shift();
      if (!task) break;
      const ok = await downloadGif(task.mediaId, task.slug);
      completed++;
      if (ok) successCount++;
      if (completed % 20 === 0 || completed === Object.keys(manifest).length) {
        console.log(`Progress: ${completed}/${Object.keys(manifest).length} GIFs downloaded (${successCount} verified)`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, (_, i) => worker(i + 1)));

  fs.writeFileSync(SRC_MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  fs.writeFileSync(LIB_MANIFEST_PATH, JSON.stringify(manifest, null, 2));

  // Verify preloaded exercises
  let missingPreloaded = 0;
  for (const item of PRELOADED_EXERCISES) {
    const p = path.join(GIFS_DIR, `${item.slug}.gif`);
    if (!fs.existsSync(p) || fs.statSync(p).size < 1000) {
      console.error(`MISSING PRELOADED GIF: ${item.slug}`);
      missingPreloaded++;
    }
  }

  console.log(`Done! Total exercises in manifest: ${Object.keys(manifest).length}. Missing preloaded GIFs: ${missingPreloaded}.`);
}

run().catch((err) => {
  console.error('Fatal error in sync-github-gifs:', err);
  process.exit(1);
});
