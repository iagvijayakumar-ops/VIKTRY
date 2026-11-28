-- ============================================================================
-- VIKTRY (formerly FORMA) — Migration 004: Ultra-Detailed Set Data Engine,
-- Body Circumference Measurements, Theme Preferences & Streak Shields
-- ============================================================================

-- 1. Extend set_logs with full training variables & JSONB metadata
ALTER TABLE IF EXISTS public.set_logs
  ADD COLUMN IF NOT EXISTS set_type TEXT DEFAULT 'N',
  ADD COLUMN IF NOT EXISTS rpe NUMERIC(3,1),
  ADD COLUMN IF NOT EXISTS rir SMALLINT,
  ADD COLUMN IF NOT EXISTS tempo TEXT,
  ADD COLUMN IF NOT EXISTS actual_rest_seconds INTEGER,
  ADD COLUMN IF NOT EXISTS side_mode TEXT DEFAULT 'bilateral',
  ADD COLUMN IF NOT EXISTS left_reps SMALLINT,
  ADD COLUMN IF NOT EXISTS right_reps SMALLINT,
  ADD COLUMN IF NOT EXISTS load_modifier TEXT DEFAULT 'standard',
  ADD COLUMN IF NOT EXISTS grip_stance TEXT,
  ADD COLUMN IF NOT EXISTS form_quality TEXT DEFAULT 'Clean',
  ADD COLUMN IF NOT EXISTS set_note TEXT,
  ADD COLUMN IF NOT EXISTS set_metadata JSONB DEFAULT '{}'::jsonb;

-- 2. Body Measurements & Circumference Tracker Table
CREATE TABLE IF NOT EXISTS public.body_measurements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  logged_date DATE NOT NULL DEFAULT CURRENT_DATE,
  chest_cm NUMERIC(5,1),
  waist_cm NUMERIC(5,1),
  shoulders_cm NUMERIC(5,1),
  left_arm_cm NUMERIC(5,1),
  right_arm_cm NUMERIC(5,1),
  left_thigh_cm NUMERIC(5,1),
  right_thigh_cm NUMERIC(5,1),
  calves_cm NUMERIC(5,1),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.body_measurements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own body measurements"
  ON public.body_measurements
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 3. User Preferences (Theme Preset, Effort Scale RPE/RIR, Streak Shields)
ALTER TABLE IF EXISTS public.profiles
  ADD COLUMN IF NOT EXISTS theme_preset TEXT DEFAULT 'obsidian-volt',
  ADD COLUMN IF NOT EXISTS effort_scale TEXT DEFAULT 'RPE',
  ADD COLUMN IF NOT EXISTS streak_shield_dates JSONB DEFAULT '[]'::jsonb;
