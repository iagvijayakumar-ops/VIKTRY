import React, { useState } from 'react';

interface MuscleMapProps {
  primaryMuscle?: string | string[];
  secondaryMuscles?: string[];
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onSelectMuscle?: (muscle: string) => void;
}

/**
 * Realistic Human Anatomical SVG Muscle Map (Anterior Front + Posterior Back)
 * Uses organic curved anatomical Bézier paths for human proportions & muscle bellies.
 */
export const MuscleMap: React.FC<MuscleMapProps> = ({
  primaryMuscle = 'Chest',
  secondaryMuscles = [],
  className = '',
  size = 'md',
  interactive = false,
  onSelectMuscle
}) => {
  const [hoveredMuscle, setHoveredMuscle] = useState<string | null>(null);

  const primaries = (Array.isArray(primaryMuscle) ? primaryMuscle : [primaryMuscle])
    .filter(Boolean)
    .map((m) => m.toLowerCase());

  const secondaries = secondaryMuscles
    .filter(Boolean)
    .map((m) => m.toLowerCase());

  const isPrimary = (m: string) => primaries.includes(m.toLowerCase());
  const isSecondary = (m: string) => !isPrimary(m) && secondaries.includes(m.toLowerCase());

  const getFill = (m: string) => {
    if (isPrimary(m)) return 'var(--accent-primary, #C6FF00)';
    if (isSecondary(m)) return 'var(--accent-secondary, #00E5FF)';
    return '#1E2536';
  };

  const getStroke = (m: string) => {
    if (isPrimary(m)) return 'var(--text-primary, #FFFFFF)';
    if (isSecondary(m)) return 'var(--accent-secondary, #00E5FF)';
    return '#475569';
  };

  const getOpacity = (m: string) => {
    if (isPrimary(m)) return 0.96;
    if (isSecondary(m)) return 0.72;
    return 0.90;
  };

  const getFilter = (m: string) => {
    if (isPrimary(m)) return 'drop-shadow(0 0 6px rgba(0,0,0,0.35))';
    if (isSecondary(m)) return 'drop-shadow(0 0 4px rgba(0,0,0,0.25))';
    return 'none';
  };

  const handleRegionClick = (muscle: string) => {
    if (interactive && onSelectMuscle) {
      onSelectMuscle(muscle);
    }
  };

  const svgDimensions =
    size === 'sm'
      ? 'w-14 h-28'
      : size === 'lg'
      ? 'w-28 h-56 sm:w-32 sm:h-64'
      : 'w-20 h-40 sm:w-24 sm:h-48';

  const regionClass = interactive
    ? 'cursor-pointer transition-all duration-200 hover:brightness-125 active:scale-[0.99]'
    : 'transition-all duration-300';

  return (
    <div className={`flex flex-col items-center gap-2 select-none ${className}`}>
      {interactive && (
        <div className="text-[11px] font-semibold text-slate-300 h-4 flex items-center gap-1.5">
          {hoveredMuscle ? (
            <span className="text-[#C6FF00] font-bold">Tap to filter: {hoveredMuscle}</span>
          ) : primaries.length > 0 ? (
            <span>
              Active: <strong className="text-[#C6FF00] capitalize">{primaries.join(', ')}</strong>
            </span>
          ) : (
            <span className="text-slate-400">Tap any muscle on Front or Back body</span>
          )}
        </div>
      )}

      <div className="flex items-center justify-center gap-3 sm:gap-5">
        {/* ==================== ANTERIOR (FRONT HUMAN ANATOMY) ==================== */}
        <div className="flex flex-col items-center">
          <svg
            className={svgDimensions}
            viewBox="0 0 120 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Human Front Muscle Anatomy"
          >
            {/* Base Human Silhouette Ambient Aura */}
            <path
              d="M60 8 C53 8 49 14 49 21 C49 26 52 31 54 33 L53 38 L34 42 C26 44 22 50 20 59 L15 88 L11 114 C10 119 14 122 17 119 L23 93 L28 68 L35 66 L37 95 L38 118 L34 155 L37 195 L38 225 C38 229 44 229 45 225 L49 192 L52 156 L58 124 L62 124 L68 156 L71 192 L75 225 C76 229 82 229 82 225 L83 195 L86 155 L82 118 L83 95 L85 66 L92 68 L97 93 L103 119 C106 122 110 119 109 114 L105 88 L100 59 C98 50 94 44 86 42 L67 38 L66 33 C68 31 71 26 71 21 C71 14 67 8 60 8 Z"
              fill="#111622"
              stroke="#263044"
              strokeWidth="1.2"
            />

            {/* Head, Cranium & Jawline */}
            <path
              d="M60 9 C53.5 9 50 14 50 20.5 C50 26.5 53.5 32 60 32 C66.5 32 70 26.5 70 20.5 C70 14 66.5 9 60 9 Z"
              fill="#1B2232"
              stroke="#475569"
              strokeWidth="1.2"
            />
            {/* Neck / Sternocleidomastoid & Anterior Traps */}
            <path
              d="M54 31 L52 39 L42 42 L55 44 L65 44 L78 42 L68 39 L66 31 Z"
              fill="#1E2536"
              stroke="#3B465E"
              strokeWidth="1"
            />

            {/* SHOULDERS — Anterior & Lateral Deltoid Caps */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Shoulders')}
              onMouseEnter={() => setHoveredMuscle('Shoulders')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Shoulders') }}
            >
              <title>Shoulders (Deltoids)</title>
              {/* Left Deltoid */}
              <path
                d="M42 42 C32 43 24 49 22 59 C22 64 26 67 31 64 C35 61 38 54 42 46 Z"
                fill={getFill('Shoulders')}
                fillOpacity={getOpacity('Shoulders')}
                stroke={getStroke('Shoulders')}
                strokeWidth="1.2"
              />
              {/* Right Deltoid */}
              <path
                d="M78 42 C88 43 96 49 98 59 C98 64 94 67 89 64 C85 61 82 54 78 46 Z"
                fill={getFill('Shoulders')}
                fillOpacity={getOpacity('Shoulders')}
                stroke={getStroke('Shoulders')}
                strokeWidth="1.2"
              />
            </g>

            {/* CHEST — Sculpted Pectoralis Major (Left & Right Plates) */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Chest')}
              onMouseEnter={() => setHoveredMuscle('Chest')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Chest') }}
            >
              <title>Chest (Pectorals)</title>
              {/* Left Pec */}
              <path
                d="M42 44 L59 45 L59 64 C54 66 43 65 39 59 C37 55 39 48 42 44 Z"
                fill={getFill('Chest')}
                fillOpacity={getOpacity('Chest')}
                stroke={getStroke('Chest')}
                strokeWidth="1.2"
              />
              {/* Right Pec */}
              <path
                d="M78 44 L61 45 L61 64 C66 66 77 65 81 59 C83 55 81 48 78 44 Z"
                fill={getFill('Chest')}
                fillOpacity={getOpacity('Chest')}
                stroke={getStroke('Chest')}
                strokeWidth="1.2"
              />
            </g>

            {/* BICEPS — Biceps Brachii Bellies */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Biceps')}
              onMouseEnter={() => setHoveredMuscle('Biceps')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Biceps') }}
            >
              <title>Biceps</title>
              {/* Left Bicep */}
              <path
                d="M23 62 C19 69 18 79 20 86 C23 88 28 87 30 82 C33 75 33 67 31 63 Z"
                fill={getFill('Biceps')}
                fillOpacity={getOpacity('Biceps')}
                stroke={getStroke('Biceps')}
                strokeWidth="1.2"
              />
              {/* Right Bicep */}
              <path
                d="M97 62 C101 69 102 79 100 86 C97 88 92 87 90 82 C87 75 87 67 89 63 Z"
                fill={getFill('Biceps')}
                fillOpacity={getOpacity('Biceps')}
                stroke={getStroke('Biceps')}
                strokeWidth="1.2"
              />
            </g>

            {/* FOREARMS — Brachioradialis & Flexors */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Forearms')}
              onMouseEnter={() => setHoveredMuscle('Forearms')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Forearms') }}
            >
              <title>Forearms</title>
              {/* Left Forearm */}
              <path
                d="M19 88 C15 95 13 106 13 114 C15 116 19 115 21 111 C25 103 28 94 28 88 Z"
                fill={getFill('Forearms')}
                fillOpacity={getOpacity('Forearms')}
                stroke={getStroke('Forearms')}
                strokeWidth="1.2"
              />
              {/* Right Forearm */}
              <path
                d="M101 88 C105 95 107 106 107 114 C105 116 101 115 99 111 C95 103 92 94 92 88 Z"
                fill={getFill('Forearms')}
                fillOpacity={getOpacity('Forearms')}
                stroke={getStroke('Forearms')}
                strokeWidth="1.2"
              />
            </g>

            {/* ABS — Anatomical 6-Pack Rectus Abdominis & Obliques */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Abs')}
              onMouseEnter={() => setHoveredMuscle('Abs')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Abs') }}
            >
              <title>Abs & Core</title>
              {/* Outer Abdominal & Oblique Shield */}
              <path
                d="M44 66 L76 66 L74 102 C70 110 64 115 60 116 C56 115 50 110 46 102 Z"
                fill={getFill('Abs')}
                fillOpacity={getOpacity('Abs')}
                stroke={getStroke('Abs')}
                strokeWidth="1.2"
              />
              {/* Linea Alba & Tendinous Inscriptions */}
              <line x1="60" y1="67" x2="60" y2="112" stroke="#0F141F" strokeWidth="1.3" />
              <line x1="46" y1="77" x2="74" y2="77" stroke="#0F141F" strokeWidth="1.1" />
              <line x1="46" y1="88" x2="74" y2="88" stroke="#0F141F" strokeWidth="1.1" />
              <line x1="48" y1="99" x2="72" y2="99" stroke="#0F141F" strokeWidth="1.1" />
            </g>

            {/* QUADRICEPS — Sweeping Outer Sweep & Inner VMO Teardrop */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Quadriceps')}
              onMouseEnter={() => setHoveredMuscle('Quadriceps')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Quadriceps') }}
            >
              <title>Quadriceps</title>
              {/* Left Quad */}
              <path
                d="M41 112 L58 117 L55 164 C52 171 42 171 38 163 C34 148 35 127 41 112 Z"
                fill={getFill('Quadriceps')}
                fillOpacity={getOpacity('Quadriceps')}
                stroke={getStroke('Quadriceps')}
                strokeWidth="1.2"
              />
              {/* Right Quad */}
              <path
                d="M79 112 L62 117 L65 164 C68 171 78 171 82 163 C86 148 85 127 79 112 Z"
                fill={getFill('Quadriceps')}
                fillOpacity={getOpacity('Quadriceps')}
                stroke={getStroke('Quadriceps')}
                strokeWidth="1.2"
              />
              {/* Quad separation lines */}
              <path d="M48 122 Q45 144 48 163" stroke="#0F141F" strokeWidth="1" fill="none" />
              <path d="M72 122 Q75 144 72 163" stroke="#0F141F" strokeWidth="1" fill="none" />
            </g>

            {/* CALVES (Anterior Tibialis & Gastroc Flare) */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Calves')}
              onMouseEnter={() => setHoveredMuscle('Calves')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Calves') }}
            >
              <title>Calves</title>
              {/* Left Calf */}
              <path
                d="M39 175 C36 187 36 202 40 218 L46 218 C50 203 52 188 49 175 Z"
                fill={getFill('Calves')}
                fillOpacity={getOpacity('Calves')}
                stroke={getStroke('Calves')}
                strokeWidth="1.2"
              />
              {/* Right Calf */}
              <path
                d="M81 175 C84 187 84 202 80 218 L74 218 C70 203 68 188 71 175 Z"
                fill={getFill('Calves')}
                fillOpacity={getOpacity('Calves')}
                stroke={getStroke('Calves')}
                strokeWidth="1.2"
              />
            </g>
          </svg>
          <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase mt-0.5">
            Front
          </span>
        </div>

        {/* ==================== POSTERIOR (BACK HUMAN ANATOMY) ==================== */}
        <div className="flex flex-col items-center">
          <svg
            className={svgDimensions}
            viewBox="0 0 120 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Human Back Muscle Anatomy"
          >
            {/* Base Human Silhouette */}
            <path
              d="M60 8 C53 8 49 14 49 21 C49 26 52 31 54 33 L53 38 L34 42 C26 44 22 50 20 59 L15 88 L11 114 C10 119 14 122 17 119 L23 93 L28 68 L35 66 L37 95 L38 118 L34 155 L37 195 L38 225 C38 229 44 229 45 225 L49 192 L52 156 L58 124 L62 124 L68 156 L71 192 L75 225 C76 229 82 229 82 225 L83 195 L86 155 L82 118 L83 95 L85 66 L92 68 L97 93 L103 119 C106 122 110 119 109 114 L105 88 L100 59 C98 50 94 44 86 42 L67 38 L66 33 C68 31 71 26 71 21 C71 14 67 8 60 8 Z"
              fill="#111622"
              stroke="#263044"
              strokeWidth="1.2"
            />

            {/* Back of Head */}
            <path
              d="M60 9 C53.5 9 50 14 50 20.5 C50 26.5 53.5 32 60 32 C66.5 32 70 26.5 70 20.5 C70 14 66.5 9 60 9 Z"
              fill="#1B2232"
              stroke="#475569"
              strokeWidth="1.2"
            />

            {/* REAR SHOULDERS — Posterior Deltoids */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Shoulders')}
              onMouseEnter={() => setHoveredMuscle('Shoulders')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Shoulders') }}
            >
              <title>Rear Shoulders (Posterior Delts)</title>
              <path
                d="M42 42 C32 43 24 49 22 59 C22 63 26 66 31 63 C35 60 39 53 42 45 Z"
                fill={getFill('Shoulders')}
                fillOpacity={getOpacity('Shoulders')}
                stroke={getStroke('Shoulders')}
                strokeWidth="1.2"
              />
              <path
                d="M78 42 C88 43 96 49 98 59 C98 63 94 66 89 63 C85 60 81 53 78 45 Z"
                fill={getFill('Shoulders')}
                fillOpacity={getOpacity('Shoulders')}
                stroke={getStroke('Shoulders')}
                strokeWidth="1.2"
              />
            </g>

            {/* BACK — Trapezius Diamond + V-Taper Latissimus Dorsi + Erectors */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Back')}
              onMouseEnter={() => setHoveredMuscle('Back')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Back') }}
            >
              <title>Back (Traps, Lats & Rhomboids)</title>
              {/* Upper & Mid Traps Diamond */}
              <path
                d="M53 33 L67 33 L78 43 L60 72 L42 43 Z"
                fill={getFill('Back')}
                fillOpacity={getOpacity('Back')}
                stroke={getStroke('Back')}
                strokeWidth="1.2"
              />
              {/* Left Lat Wing */}
              <path
                d="M41 46 L59 71 L58 100 L44 96 C38 82 36 62 41 46 Z"
                fill={getFill('Back')}
                fillOpacity={getOpacity('Back')}
                stroke={getStroke('Back')}
                strokeWidth="1.2"
              />
              {/* Right Lat Wing */}
              <path
                d="M79 46 L61 71 L62 100 L76 96 C82 82 84 62 79 46 Z"
                fill={getFill('Back')}
                fillOpacity={getOpacity('Back')}
                stroke={getStroke('Back')}
                strokeWidth="1.2"
              />
            </g>

            {/* TRICEPS — Lateral & Long Head Horseshoe */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Triceps')}
              onMouseEnter={() => setHoveredMuscle('Triceps')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Triceps') }}
            >
              <title>Triceps</title>
              {/* Left Tricep */}
              <path
                d="M23 62 C19 70 18 79 20 86 C23 88 28 87 30 82 C33 75 33 67 31 63 Z"
                fill={getFill('Triceps')}
                fillOpacity={getOpacity('Triceps')}
                stroke={getStroke('Triceps')}
                strokeWidth="1.2"
              />
              {/* Right Tricep */}
              <path
                d="M97 62 C101 70 102 79 100 86 C97 88 92 87 90 82 C87 75 87 67 89 63 Z"
                fill={getFill('Triceps')}
                fillOpacity={getOpacity('Triceps')}
                stroke={getStroke('Triceps')}
                strokeWidth="1.2"
              />
            </g>

            {/* FOREARMS (Posterior Extensors) */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Forearms')}
              onMouseEnter={() => setHoveredMuscle('Forearms')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Forearms') }}
            >
              <title>Forearms</title>
              <path
                d="M19 88 C15 95 13 106 13 114 C15 116 19 115 21 111 C25 103 28 94 28 88 Z"
                fill={getFill('Forearms')}
                fillOpacity={getOpacity('Forearms')}
                stroke={getStroke('Forearms')}
                strokeWidth="1.2"
              />
              <path
                d="M101 88 C105 95 107 106 107 114 C105 116 101 115 99 111 C95 103 92 94 92 88 Z"
                fill={getFill('Forearms')}
                fillOpacity={getOpacity('Forearms')}
                stroke={getStroke('Forearms')}
                strokeWidth="1.2"
              />
            </g>

            {/* GLUTES — Sculpted Gluteus Maximus & Medius */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Glutes')}
              onMouseEnter={() => setHoveredMuscle('Glutes')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Glutes') }}
            >
              <title>Glutes</title>
              {/* Left Glute */}
              <path
                d="M44 98 L59 101 L59 124 C51 128 40 124 39 114 C38 107 40 101 44 98 Z"
                fill={getFill('Glutes')}
                fillOpacity={getOpacity('Glutes')}
                stroke={getStroke('Glutes')}
                strokeWidth="1.2"
              />
              {/* Right Glute */}
              <path
                d="M76 98 L61 101 L61 124 C69 128 80 124 81 114 C82 107 80 101 76 98 Z"
                fill={getFill('Glutes')}
                fillOpacity={getOpacity('Glutes')}
                stroke={getStroke('Glutes')}
                strokeWidth="1.2"
              />
            </g>

            {/* HAMSTRINGS — Biceps Femoris & Semitendinosus */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Hamstrings')}
              onMouseEnter={() => setHoveredMuscle('Hamstrings')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Hamstrings') }}
            >
              <title>Hamstrings</title>
              {/* Left Hamstring */}
              <path
                d="M40 125 L57 127 L54 167 C49 172 41 171 38 164 C36 150 37 136 40 125 Z"
                fill={getFill('Hamstrings')}
                fillOpacity={getOpacity('Hamstrings')}
                stroke={getStroke('Hamstrings')}
                strokeWidth="1.2"
              />
              {/* Right Hamstring */}
              <path
                d="M80 125 L63 127 L66 167 C71 172 79 171 82 164 C84 150 83 136 80 125 Z"
                fill={getFill('Hamstrings')}
                fillOpacity={getOpacity('Hamstrings')}
                stroke={getStroke('Hamstrings')}
                strokeWidth="1.2"
              />
            </g>

            {/* CALVES — Dual-Headed Gastrocnemius Diamond */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Calves')}
              onMouseEnter={() => setHoveredMuscle('Calves')}
              onMouseLeave={() => setHoveredMuscle(null)}
              style={{ filter: getFilter('Calves') }}
            >
              <title>Calves (Gastrocnemius & Soleus)</title>
              {/* Left Calf */}
              <path
                d="M39 174 C35 186 36 201 40 218 L46 218 C51 201 52 186 49 174 Z"
                fill={getFill('Calves')}
                fillOpacity={getOpacity('Calves')}
                stroke={getStroke('Calves')}
                strokeWidth="1.2"
              />
              {/* Right Calf */}
              <path
                d="M81 174 C85 186 84 201 80 218 L74 218 C69 201 68 186 71 174 Z"
                fill={getFill('Calves')}
                fillOpacity={getOpacity('Calves')}
                stroke={getStroke('Calves')}
                strokeWidth="1.2"
              />
            </g>
          </svg>
          <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase mt-0.5">
            Back
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 text-[10px] text-slate-400">
        <span className="flex items-center gap-1">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: 'var(--vk-accent, #C6FF00)' }}
          />
          Primary
        </span>
        <span className="flex items-center gap-1">
          <span
            className="w-2.5 h-2.5 rounded-full opacity-75"
            style={{ backgroundColor: 'var(--vk-secondary, #00E5FF)' }}
          />
          Secondary
        </span>
      </div>
    </div>
  );
};
