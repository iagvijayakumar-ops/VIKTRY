# VIKTRY — Personal Fitness Command Center

> **Elite Hypertrophy, Cardio & Recovery Intelligence for Vijayakumar**  
> *100% Free Forever • Zero Paywalls • Standalone PWA & Android App Ready*

##https://viktry.vercel.app/
>>click the link above to access

---

## 🚀 Overview

**VIKTRY** is a state-of-the-art, high-performance personal fitness command center designed for uncompromising athletes. Built with an **Apple Liquid Glass Obsidian Dark** aesthetic and electrified with vibrant neon accent themes, VIKTRY bridges the gap between elite strength coaching and effortless gym-floor execution.

Featuring 139+ verified, locally bundled exercise GIF animations, realistic anatomical muscle maps, an ultra-detailed set telemetry engine, and offline-first PWA capabilities, VIKTRY delivers a frictionless training experience.

---

## 💎 Core Architecture & 100% Free Unlocked Features

- **100% Free Forever**: Zero paywalls, no subscription tiers, no locked badges, and no Stripe/Razorpay friction. All advanced analytics and AI coach prompt exports are fully unlocked for every user.
- **Dedicated Athlete Profile**: Configured for **Vijayakumar** (`iagvijayakumar@gmail.com`) with custom avatar and personalized progress telemetry.
- **Mobile-First Ergonomics**: Designed for the gym floor with a 44px+ touch hitbox standard, fixed thumb-zone bottom navigation, and a simulated **Mobile Handheld Shell** mode for desktop previews.
- **Liquid Glass Theme Presets**: Switch instantly between 4 stunning neon-accented dark themes:
  - `obsidian-volt` (Electric Lime `#C6FF00`)
  - `liquid-obsidian` (Cyan `#00E5FF`)
  - `solar-crimson` (Crimson Flame `#FF3366`)
  - `amoled-stealth` (Pure OLED Black `#000000`)

---

## ⚡ Key Features & Gym-Floor Shortcuts

### 1. 139+ Local Exercise GIF Visual System
- Every workout exercise and the comprehensive **Exercise Library** feature crisp, looping `.gif` visual demonstrations bundled locally in `/public/exercises/gifs/`.
- Zero broken links, zero reliance on unstable external CDNs, and fully functional offline in low-signal gym basements.

### 2. Upgraded Realistic Human `<MuscleMap />`
- Interactive Front and Back human muscle silhouettes featuring sculpted, organic curved Bézier paths for Deltoids, Pectorals, Biceps, Forearms, 6-pack Rectus Abdominis, Obliques, Quads, Calves, Traps, Lats, Triceps, Glutes, and Hamstrings.
- Color-coded training volume visualization (Cold $\rightarrow$ Warm $\rightarrow$ Optimal Hypertrophy $\rightarrow$ Overreached).

### 3. Ultra-Detailed "Capture Everything" Set Data Engine
- **Primary Inline Row**: `[Set # / Type] | [Previous Ghost] | [Weight (-/+)] | [Reps (-/+)] | [Details ⋯] | [✓ Complete]`
- **Expandable Full Set Data Drawer (`⋯`)**:
  - **Set Type**: Warmup (`W`), Normal (`N`), Drop Set (`D`), Failure (`F`), Rest-Pause (`RP`), Myo-Reps (`MYO`), Peak Contraction (`P`).
  - **Effort Scale**: Toggle between **RPE** (6.0–10.0) and **RIR** (5–0).
  - **Tempo Logging**: Eccentric – Pause – Concentric – Top (e.g., `3-1-1-0`).
  - **Rest & Side Telemetry**: Actual rest timer taken, Unilateral Left/Right reps, Load Modifier (`standard`, `weighted`, `assisted`), and Grip/Stance variation.
  - **Form Quality & Notes**: Clean, Grind, Form Breakdown, or Joint Tight/Pain tags plus custom notes.

### 4. Gym-Floor Tactical Shortcuts
- **1-Tap Gym Run Focus Mode**: Enlarges active bench-side controls for effortless tracking between sets.
- **Machine Busy — Defer Exercise**: Instantly moves an occupied exercise to the bottom of today's queue without disrupting workout state.
- **1-Tap Equipment Occupied — Smart Swap**: Suggests 3 biomechanically equivalent alternatives filtered by your gym's available equipment with looping GIF previews.
- **Supersets, Trisets & Circuits**: Group exercises together with automatic set-by-set cycling.
- **Live Ghost Racer Target Bar**: Real-time comparison against your previous session's performance.
- **Hands-Free Voice-to-Set Logger**: Web Speech API integration supporting natural voice commands (e.g., *"80 kg for 10 reps RPE 8.5"*).

### 5. Progress Analytics & Circumference Tracker
- **Body Measurements & Circumference Tracker**: Track Chest, Waist, Shoulders, Left/Right Arms, Left/Right Thighs, and Calves (in `cm`) with interactive trendline charts.
- **Weekly Muscle Volume Landmarks**: Monitor MEV (Minimum Effective Volume) and MRV (Maximum Recoverable Volume) across all muscle groups.
- **Body Weight 7-Day Moving Average & Before/After Photo Swipe Slider**.

### 6. Profile "AI Coach Prompt" Week-Range Exporter
- Filter training logs by week range (e.g., Week 1 to Week 5).
- Export structured training telemetry, set types, RPE/RIR, and body measurements as a ready-to-paste prompt for AI coaches or LLMs.

### 7. Data Ownership & Backup
- **1-Tap Full JSON Backup & Restore**: Instantly export or import your entire workout history, body measurements, and user preferences.

---

## 📱 PWA Installation & Native Android APK

VIKTRY is built as a Progressive Web App (PWA) with offline capabilities:
- **Instant PWA Installation**: Tap **"Install VIKTRY"** in the header on Android Chrome, iOS Safari, or Desktop.
- **Capacitor 8 Android APK**: Bundle into a native Android app using:
  ```bash
  npm run mobile:android
  ```

---

## 🛠️ Tech Stack & Development

- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 + Liquid Glass CSS variables
- **Icons**: Lucide React
- **State Management**: Zustand with persistent local storage & Supabase RLS sync
- **Mobile Packaging**: Capacitor 8 (`@capacitor/core`, `@capacitor/cli`) + `vite-plugin-pwa`

---

### Local Development Commands

```bash
# Install dependencies
npm install

# Run Vite dev server on port 3000
npm run dev

# Build for production
npm run build

# Open Android Studio via Capacitor
npm run mobile:android
```

---
*© 2026 VIKTRY • Engineered by Vijayakumar.*
