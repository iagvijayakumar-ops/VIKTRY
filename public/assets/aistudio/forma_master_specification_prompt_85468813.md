# PROJECT: FORMA — PERSONAL FITNESS COMMAND CENTER
**Tagline:** *Train with intention. Track your evolution.*

---

## ROLE & MISSION
Act as a world-class Principal Product Designer, Senior Full-Stack Architect, Sports Science UX Specialist, and DevOps Engineer. Your mission is to design, architect, develop, test, and prepare for production deployment **FORMA**—a personalized, high-craft gym workout and fitness command center.

This must be a **complete, end-to-end, production-ready web application**—not a static landing page, UI prototype, or mock dashboard. Every workflow, database mutation, authentication guard, timer, chart, and media fallback must function reliably across Android Chrome, iOS Safari, tablets, and desktop browsers. Build FORMA to the polish level of a flagship billion-dollar health-tech product.

---

## 1. PRODUCT VISION & CORE CAPABILITIES
FORMA is a personal athletic operating system that unifies structured hypertrophy/strength training, daily cardiovascular conditioning, recovery intelligence, and longitudinal performance analytics.

### Core Deliverables
- **Structured 6-Day Split (Monday Rest Day)** preloaded with exercise metadata, instructions, and visual demonstrations.
- **Apple Liquid Glass Dark Interface** engineered for gym-floor legibility, low-glare ambient lighting, and fluid tactile responsiveness.
- **Interactive Live Workout Logger** with progressive overload hints, set types, RPE tracking, plate calculator, and a persistent floating rest timer.
- **Daily 30-Minute Cardio Tracker** with live telemetry, circular progress ring, and multi-modality support.
- **Visual Exercise Library** with centralized media mapping, lazy loading, and guaranteed visual fallbacks.
- **Recovery, Readiness & Body Metrics** tracking (bodyweight trendlines, hydration, sleep, and muscle recovery heatmap).
- **Real-Data Analytics Engine** with interactive Recharts visualizations, 1RM estimation, and strict empty-state handling.
- **Offline-Resilient PWA Architecture** backed by Supabase (PostgreSQL, Google OAuth, Row Level Security) and deployed on Vercel.

---

## 2. DESIGN SYSTEM: APPLE LIQUID GLASS & OBSIDIAN DARK THEME

### 2.1 Visual Philosophy
Blend **Apple’s Liquid Glass aesthetic** (visionOS / modern iOS translucent depth, specular rim highlights, fluid spring physics, floating pill docks) with a **deep Obsidian Dark Mode** inspired by WHOOP, Apple Fitness+, and Strong. The interface must feel luminous, tactile, and razor-sharp—never muddy, cluttered, or generically "AI neon."

### 2.2 Color Palette & Ambient Lighting
- **Primary Canvas (Deep Obsidian):** `#08090C` to `#101114`
- **Elevated Dark Base:** `#14161C`
- **Primary Accent (Luminous Garnet):** `#9E1B3F` (Base `#8F1738`, Highlight `#D93860`)
- **Secondary Accent (Sapphire / Royal Blue):** `#3159A8` (Highlight `#5282E5`)
- **Success / Recovery Emerald:** `#22C58B`
- **Warm Ivory Text (Primary):** `#F7E7D9`
- **Muted Slate Text (Secondary):** `#9BA3B4`
- **Ambient Background Mesh:** Two subtle, ultra-blurred radial light orbs (`blur-[140px]`, opacity `12%–18%`) in Garnet and Royal Blue positioned behind the dark canvas so frosted glass surfaces genuinely refract color and depth.

### 2.3 Liquid Glass Surface Hierarchy (CSS / Tailwind Tokens)
Implement a strict 3-tier translucent material system:
1. **Tier 1 — Base Glass Cards (Dashboard Widgets, Exercise Cards):**
   - Background: `rgba(25, 27, 34, 0.55)` with subtle diagonal sheen (`linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.01) 100%)`)
   - Blur: `backdrop-filter: blur(20px) saturate(160%)`
   - Specular Border: `1px solid rgba(255, 255, 255, 0.10)` with a brighter top-edge highlight (`inset 0 1px 0 rgba(255, 255, 255, 0.18)`)
   - Radius: `24px` (`rounded-3xl`)
2. **Tier 2 — Elevated Liquid Panels (Modals, Bottom Sheets, Exercise Detail Drawer):**
   - Background: `rgba(20, 22, 28, 0.72)`
   - Blur: `backdrop-filter: blur(32px) saturate(180%)`
   - Shadow: Deep ambient drop shadow `0 24px 48px -12px rgba(0, 0, 0, 0.65)` + hairline inner specular rim.
3. **Tier 3 — Floating Liquid Controls (Mobile Floating Pill Dock, Active Session Dynamic Pill, Primary CTAs):**
   - Pill-shaped (`rounded-full`) floating navigation dock detached `16px` from the bottom edge on mobile.
   - Interactive liquid buttons with spring scale (`whileTap={{ scale: 0.96 }}`), subtle hover specular sweep, and soft Garnet/Blue outer glow on active state.

### 2.4 Typography & Accessibility Guardrails
- **Primary UI Font:** `Inter` or `Manrope` (with `-apple-system, BlinkMacSystemFont` system fallbacks).
- **Numeric / Telemetry Display:** Enforce `font-variant-numeric: tabular-nums` on all timers, set weights, reps, and volume counters so numbers never jitter during live countdowns.
- **Contrast & Performance:** Maintain WCAG AA text contrast ($\ge 4.5:1$) on all glass surfaces. Honor `prefers-reduced-motion` and `prefers-reduced-transparency` media queries (falling back to solid `#191B20` surfaces when requested).

### 2.5 Responsive Navigation & Dynamic Session Pill
- **Desktop:** Collapsible frosted glass sidebar (`260px` expanded / `80px` rail).
- **Mobile:** Floating Apple-style Liquid Glass bottom pill dock with 5 primary destinations:
  1. `Dashboard`
  2. `Workout` (Today’s Plan & Active Logger)
  3. `Library` (Visual Exercise Database)
  4. `Progress` (Analytics & Body Metrics)
  5. `Profile` (Settings, Schedule & Export)
- **Persistent Dynamic Island Pill:** Whenever a weight workout or cardio session is active and the user navigates to another tab, display a sleek floating Liquid Glass pill at the top showing elapsed time, active rest countdown, and a one-tap button to return to the session.

---

## 3. AUTHENTICATION, ONBOARDING & PERSONALIZATION
Implement **Supabase Auth with Google OAuth 2.0**:
- Seamless "Continue with Google" sign-in flow with persistent HTTP-only cookie sessions via Next.js middleware.
- Protected application routes with automatic redirects for unauthenticated users.
- Strict Row Level Security (RLS) ensuring complete user-level data isolation.
- **First-Login Multi-Step Liquid Glass Onboarding:**
  - Display name & avatar (pre-populated from Google profile, editable).
  - Biometrics: Age, height (cm/ft-in), starting weight (kg/lbs, optional).
  - Fitness level: `Beginner` | `Intermediate` | `Advanced`.
  - Primary goals: Hypertrophy, Strength, Fat Loss, Endurance, General Fitness.
  - Preferred unit system (`kg/km` default, toggleable to `lbs/mi`), preferred workout duration, and training start date.
  - Optional daily hydration target (default `3000 ml`) and daily cardio target (default `30 min`).
- Full profile editing from the Profile tab without exposing private user data publicly.

---

## 4. THE PERSONAL 6-DAY WORKOUT PROGRAM
**CRITICAL RULE: MONDAY IS ALWAYS THE SCHEDULED REST DAY.**
The streak and consistency engine must recognize Monday as a valid recovery day so taking Monday off preserves the user’s streak.

### Weekly Schedule Overview
| Day | Split Focus | Session Type |
| :--- | :--- | :--- |
| **Monday** | Rest & Recovery | Recovery Dashboard, Mobility & Optional Walk |
| **Tuesday** | Chest + Triceps + Abs | Push / Core Hypertrophy (7 Exercises) |
| **Wednesday** | Back + Biceps | Pull Hypertrophy (6 Exercises) |
| **Thursday** | Complete Legs + Abs | Lower Body Strength & Core (7 Exercises) |
| **Friday** | Chest + Shoulders | Upper Push & Delts (6 Exercises) |
| **Saturday** | Back + Full Arms | Back Width/Thickness & Arms (7 Exercises) |
| **Sunday** | Complete Legs + Abs | Posterior Chain, Quads & Core (8 Exercises) |

### Preloaded Exercise Blueprint
Every preloaded exercise must include: Target primary/secondary muscles, default sets, rep range, recommended rest timer (60s–120s), equipment, difficulty, step-by-step instructions, breathing cues, common mistakes, and visual demonstration asset.

- **TUESDAY — CHEST + TRICEPS + ABS**
  1. Barbell Bench Press — `3 × 8–10` (Rest: 120s)
  2. Incline Dumbbell Press — `3 × 10–12` (Rest: 90s)
  3. Pec Deck Fly — `3 × 12` (Rest: 60s)
  4. Cable Triceps Pushdown — `3 × 12` (Rest: 60s)
  5. Overhead Triceps Extension — `2 × 12` (Rest: 60s)
  6. Cable Crunch — `3 × 15` (Rest: 60s)
  7. Hanging Knee Raises — `3 × 12` (Rest: 60s)

- **WEDNESDAY — BACK + BICEPS**
  1. Lat Pulldown — `3 × 10` (Rest: 90s)
  2. Seated Cable Row — `3 × 10–12` (Rest: 90s)
  3. Chest-Supported Row — `3 × 10` (Rest: 90s)
  4. Face Pulls — `2 × 15` (Rest: 60s)
  5. Dumbbell Bicep Curls — `3 × 12` (Rest: 60s)
  6. Hammer Curls — `3 × 12` (Rest: 60s)

- **THURSDAY — COMPLETE LEGS + ABS**
  1. Barbell Squat — `3 × 8–10` (Rest: 150s)
  2. Leg Press — `3 × 12` (Rest: 120s)
  3. Romanian Deadlift — `3 × 10` (Rest: 120s)
  4. Leg Extension — `2 × 12` (Rest: 60s)
  5. Leg Curl — `2 × 12` (Rest: 60s)
  6. Standing Calf Raises — `3 × 15` (Rest: 60s)
  7. Plank — `3 × 30–45 sec` (Rest: 60s)

- **FRIDAY — CHEST + SHOULDERS**
  1. Incline Bench Press — `3 × 8–10` (Rest: 120s)
  2. Machine Chest Press — `3 × 10` (Rest: 90s)
  3. Cable Chest Fly — `2 × 12–15` (Rest: 60s)
  4. Seated Shoulder Press — `3 × 10` (Rest: 90s)
  5. Dumbbell Lateral Raises — `3 × 15` (Rest: 60s)
  6. Reverse Pec Deck — `2 × 15` (Rest: 60s)

- **SATURDAY — BACK + FULL ARMS**
  1. Assisted Pull-ups — `3 × 8–10` (Rest: 90s)
  2. One-arm Dumbbell Row — `3 × 10` (Rest: 90s)
  3. Straight-arm Pulldown — `2 × 12` (Rest: 60s)
  4. EZ-bar Bicep Curl — `3 × 10` (Rest: 60s)
  5. Incline Dumbbell Curl — `2 × 12` (Rest: 60s)
  6. Rope Triceps Pushdown — `3 × 12` (Rest: 60s)
  7. Overhead Cable Extension — `2 × 12` (Rest: 60s)

- **SUNDAY — COMPLETE LEGS + ABS**
  1. Hack Squat — `3 × 10` (Rest: 120s)
  2. Bulgarian Split Squat — `2 × 10 per leg` (Rest: 90s)
  3. Seated Leg Curl — `3 × 12` (Rest: 60s)
  4. Hip Thrust — `3 × 10` (Rest: 120s)
  5. Leg Extension — `2 × 12` (Rest: 60s)
  6. Seated Calf Raises — `3 × 15` (Rest: 60s)
  7. Reverse Crunches — `3 × 15` (Rest: 60s)
  8. Plank — `2 × 45 sec` (Rest: 60s)

- **MONDAY — REST & RECOVERY DASHBOARD**
  - Displays a serene sapphire-tinted Recovery View instead of a lift checklist.
  - Shows: Weekly Volume & Consistency Score, Muscle Recovery Heatmap, Guided 10-Minute Mobility/Stretching Checklist, Optional 30-Minute Gentle Walk launcher, and Preview of Tuesday’s Chest + Triceps + Abs session.

---

## 5. VISUAL EXERCISE LIBRARY & MEDIA ARCHITECTURE
**CRITICAL FEATURE:** No text-only exercise lists. Every exercise must have a crisp visual demonstration.

- **Media Priority Cascade:**
  1. Smooth looping exercise animation / optimized MP4 (`<video autoPlay loop muted playsInline>`).
  2. High-resolution looping GIF demonstration.
  3. High-contrast anatomical / gym photo fallback.
  4. Styled vector muscle-group SVG fallback if offline or asset fails—**zero broken image icons ever**.
- **Centralized Asset Mapping (`lib/exercise-media.ts`):** Map every exercise ID to verified, properly licensed media sources (e.g., ExerciseDB / curated open-license exercise media CDN or local `/public/exercises/` optimized WebM/WebP assets) with lazy loading (`IntersectionObserver`) and skeleton shimmer loaders.
- **Search & Multi-Faceted Filtering:**
  - Instant search by name or equipment.
  - Filter pills: Muscle Group (`Chest`, `Back`, `Shoulders`, `Biceps`, `Triceps`, `Forearms`, `Quadriceps`, `Hamstrings`, `Glutes`, `Calves`, `Abs`) and Equipment (`Barbell`, `Dumbbell`, `Cable`, `Machine`, `Bodyweight`).
  - Bookmark/Favorite toggle and **"Swap into Today's Workout"** action that suggests biomechanically equivalent alternatives.
- **Detailed Exercise Sheet (Tier 2 Liquid Glass Modal):**
  - Large visual demonstration player with pause/play toggle.
  - Primary & secondary muscle tags.
  - Structured breakdown: Starting Position, Step-by-Step Execution, Breathing Mechanics, Common Mistakes, and Safety Cues.
  - Personal History tab inside the modal showing the user's past logged sets and PR for that specific movement.

---

## 6. LIVE WORKOUT LOGGER & PRO-GRADE TRAINING TOOLS
Transform the Daily Workout view into a distraction-free, thumb-friendly personal trainer:

- **Session Header:** Date, day of week, split title, target muscles, total exercises, estimated duration, live elapsed timer, and an animated Liquid Glass completion progress bar.
- **Interactive Set Matrix:**
  - Columns: `SET` | `TYPE` (`W` Warm-up, `N` Normal, `D` Drop, `F` Failure) | `PREVIOUS` (ghost reference from last session, e.g., `80 × 10`) | `KG` | `REPS` | `RPE` (optional) | `✓`
  - **Progressive Overload Engine:** Automatically displays a subtle badge if the user hit the top of the rep range last session (e.g., *"Ready to progress: Try 82.5 kg"*).
  - Support time-based sets (e.g., Plank `45s`) with a built-in inline hold countdown timer.
  - Add/delete sets, skip exercise, reorder exercises, link two exercises as a **Superset**, or attach persistent exercise notes (e.g., *"Seat pin on hole 4"*).
- **Integrated Training Utilities:**
  - **Smart Rest Timer:** Auto-triggers upon checking off a set; includes `-15s / +15s`, Pause, Skip, subtle Web Audio chime, and optional mobile haptic vibration (`navigator.vibrate`).
  - **Barbell Plate Calculator:** One-tap modal on barbell lifts showing exact plates per side for a 20 kg (or 45 lb) bar.
  - **Live 1RM Estimator:** Calculates estimated 1-Rep Max using the Epley formula: $\text{1RM} = w \times \left(1 + \frac{r}{30}\right)$.
- **Explicit Workout Completion & Celebration Screen:**
  - Workouts auto-save every set locally and to Supabase, but are only finalized when the user taps **"Finish Workout"**.
  - Displays a Liquid Glass **Session Summary Card**: Total duration, sets completed, total reps, total tonnage lifted (kg), newly unlocked Personal Records (highlighted with Garnet glow), and an option to export/download the summary card as an image.

---

## 7. DAILY 30-MINUTE CARDIO TRACKER
Cardio is a daily pillar (7 days/week, including optional walking on Monday) tracked independently so incomplete cardio never blocks weight-training completion.

- **Default Preset:** Treadmill Walking — `30 min` | `4.0–5.0 km/h` | `3–6% incline` | `Moderate Intensity`.
- **Supported Modalities:** Treadmill Walking, Outdoor Walking, Cycling, Elliptical, Stair Climber, Jogging/Running.
- **Interactive Telemetry UI:**
  - Large luminous **30-Minute Liquid Progress Ring** with glowing gradient stroke.
  - Start / Pause / Resume / Finish controls with background timestamp delta tracking (so the timer stays accurate even if the phone screen locks).
  - Customizable inputs: Duration, Distance (km), Speed (km/h), Incline (%), Average Heart Rate (optional), and **Estimated Calories** (explicitly labeled as *Estimated* based on MET values and user bodyweight).
  - Quick manual log option for cardio completed without the live timer.

---

## 8. DASHBOARD, RECOVERY & PROGRESS ANALYTICS

### 8.1 Personalized Command Dashboard
- **Hero Greeting:** Time-aware greeting with Google profile name, avatar, current date, and active streak badge.
- **Hero Action Card (Today's Workout):** Displays today’s split (or Monday Recovery), muscle groups, exercise count, estimated duration, and a primary Liquid Glass **"Start Workout"** CTA.
- **Bento Grid Modules:**
  - **Weekly Schedule Strip (Mon–Sun):** Visual pills marking Rest Day, Completed Days, Today, and Upcoming Days.
  - **Daily Cardio Ring:** 30-minute circular tracker with quick-start button.
  - **Readiness & Hydration Widget:** Quick one-tap water logger (`+250ml` / `+500ml`) and daily readiness check-in (Sleep hours + Energy 1–5).
  - **Key Personal Records:** Live cards for Bench Press, Barbell Squat, Romanian Deadlift, and recent PRs.
  - **Recent Activity Feed:** Chronological list of recent strength and cardio sessions.

### 8.2 Progress & Analytics Suite (Real Data Only)
**STRICT RULE: Never fabricate placeholder/fake metrics.** Display refined Liquid Glass empty states with clear CTAs until the user logs real sessions.
- **Date Range Filters:** `7D` | `30D` | `90D` | `All Time`.
- **Interactive Recharts Visualizations (styled for dark glass):**
  1. **Strength Progression Line/Area Chart:** Filterable by any exercise (plots Top Set Weight & Estimated 1RM).
  2. **Weekly Training Volume Bar Chart:** Total kg lifted per week.
  3. **Cardio Duration & Distance Trend:** Daily minutes vs. 30-minute target reference line.
  4. **Monthly Consistency Heatmap Calendar:** GitHub-style athletic consistency grid (distinguishing Strength, Cardio, Both, and Scheduled Rest Days).
  5. **Bodyweight & 7-Day Moving Average Chart:** Smooth trendline for body composition tracking.
- **Interactive Anatomical Muscle Heatmap (SVG):** Front/back body diagram highlighting muscles worked over the past 7 days by intensity/volume.
- **Full Workout History Log:** Expandable past sessions with ability to edit or delete entries.

---

## 9. CUSTOMIZATION, REMINDERS & DATA OWNERSHIP
- **Program Customization:** Users can edit sets/reps, reorder or swap exercises, add custom exercises, adjust cardio targets, or reset back to the original FORMA 6-Day Program at any time.
- **Opt-In Reminders:** Toggleable Workout, Cardio, and Recovery reminders. **Never request browser Notification permission on page load**—only prompt after the user explicitly enables a reminder toggle.
- **Data Portability:** One-click export of all workout logs, cardio sessions, and body metrics to **JSON** or **CSV**, plus a safeguarded "Reset History" option.

---

## 10. TECHNICAL ARCHITECTURE & DATABASE SCHEMA

### 10.1 Production Tech Stack
- **Framework:** Next.js 15+ (App Router, React Server Components, TypeScript strict mode)
- **Styling & Motion:** Tailwind CSS, `shadcn/ui` (customized for Liquid Glass), Framer Motion, Lucide Icons
- **Charts & State:** Recharts, Zustand (for active live workout & timer state with `persist` middleware)
- **Backend & Auth:** Supabase (PostgreSQL, Supabase Auth with Google OAuth, Row Level Security)
- **Validation & PWA:** Zod schema validation, Web App Manifest + Service Worker for Android/iOS installability and offline workout queue sync
- **Deployment:** Vercel (Frontend/API) + Supabase Cloud (Database/Auth)

### 10.2 PostgreSQL Schema (Supabase + RLS)
Create clean SQL migration scripts with foreign keys, composite indexes, `created_at`/`updated_at` triggers, and strict RLS policies (`auth.uid() = user_id`) across all user tables:
1. `profiles` — User metadata, onboarding biometrics, units, targets.
2. `workout_programs` — Default FORMA program + user-customized variants.
3. `workout_days` — Monday (rest) through Sunday schedule definitions.
4. `exercises` — Master library (system + custom user exercises) with media keys & instructions.
5. `program_exercises` — Junction mapping exercises to `workout_days` with order, target sets/reps, rest seconds.
6. `workout_sessions` — Active/completed lift sessions, timestamps, total volume, notes.
7. `exercise_logs` — Exercises performed within a session, superset group ID, skipped flag.
8. `set_logs` — Individual sets: set number, set type (`W`/`N`/`D`/`F`), weight, reps, duration_sec, rpe, completed boolean.
9. `cardio_sessions` — Daily cardio logs: modality, duration_sec, distance_km, speed_kmh, incline_pct, estimated_calories.
10. `personal_records` — Auto-maintained best weight, best volume, and best estimated 1RM per exercise.
11. `body_metrics` — Daily bodyweight, sleep hours, readiness score, hydration_ml.
12. `user_favorites` — Favorited exercise IDs.
13. `user_preferences` — Reminder schedules, theme transparency preference, audio/haptic timer settings.

---

## 11. ENGINEERING QUALITY, SECURITY & TESTING CHECKLIST

### Quality & Security Mandates
- **Zero Hardcoded Secrets:** All Supabase keys and OAuth secrets stored strictly in `.env.local` (provide a complete `.env.example`).
- **Resilience:** React Error Boundaries on every major route, graceful API error toasts, Zod validation on all forms/API routes, and offline-first set logging that queues mutations in `localStorage`/IndexedDB and syncs automatically when connectivity returns.
- **Zero Dead Ends:** No broken routes, no dummy buttons, no unhandled media errors, and no layout shift on mobile keyboards.

### Required Deliverables
1. Complete, production-ready source code & clean folder structure.
2. Complete PostgreSQL SQL migration & seed scripts (preloading the exact 6-day FORMA program + exercise library).
3. `.env.example` configuration file.
4. Step-by-step **Google OAuth + Supabase Setup Guide**.
5. **Vercel Deployment Guide** & comprehensive `README.md`.
6. **End-to-End Verification Checklist** covering:
   - Google OAuth Login / Logout / Session Persistence
   - First-time Onboarding & Profile Updates
   - RLS Isolation (User A cannot query User B)
   - Live Set Logging, Rest Timer, Plate Calculator & Progressive Overload Hints
   - Offline Logging & Reconnection Sync
   - Cardio Timer & Background Elapsed Accuracy
   - Real-Data Charts & Empty States
   - Visual Exercise Fallback Behavior
   - Android Chrome & Desktop Responsive Liquid Glass Rendering

---

## 12. EXECUTION DIRECTIVE
Deliver **FORMA** as a genuinely usable, end-to-end athletic command center:
**Open App → Google Sign-In → Onboarding → Liquid Glass Dashboard → Today’s Workout → Watch Visual Form Demo → Log Sets with Rest Timer → Complete Workout & Unlock PRs → Track 30-Min Cardio → Analyze Real Progress.**

Do not stop at a homepage or skeleton. Implement the complete architecture, wire real persistence, handle all edge cases, and provide clear setup documentation if external credentials are needed. Build FORMA as if it launches publicly tomorrow.