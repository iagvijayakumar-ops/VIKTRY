import React from 'react';

interface MuscleMapProps {
  primaryMuscle?: string | string[];
  secondaryMuscles?: string[];
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onSelectMuscle?: (muscle: string) => void;
}

export const MuscleMap: React.FC<MuscleMapProps> = ({
  primaryMuscle = 'Chest',
  secondaryMuscles = [],
  className = '',
  size = 'md',
  interactive = false,
  onSelectMuscle
}) => {
  const primaries = (Array.isArray(primaryMuscle) ? primaryMuscle : [primaryMuscle])
    .filter(Boolean)
    .map((m) => m.toLowerCase());

  const secondaries = secondaryMuscles
    .filter(Boolean)
    .map((m) => m.toLowerCase());

  const isPrimary = (m: string) => primaries.includes(m.toLowerCase());
  const isSecondary = (m: string) => !isPrimary(m) && secondaries.includes(m.toLowerCase());

  const getFill = (m: string) => {
    if (isPrimary(m)) return '#C6FF00'; // Electric Volt
    if (isSecondary(m)) return '#00E5FF'; // Electric Cyan
    return '#1E2433'; // Subtle Graphite
  };

  const getOpacity = (m: string) => {
    if (isPrimary(m)) return 0.95;
    if (isSecondary(m)) return 0.6;
    return 1;
  };

  const getFilter = (m: string) => {
    if (isPrimary(m)) return 'drop-shadow(0 0 6px rgba(198,255,0,0.65))';
    if (isSecondary(m)) return 'drop-shadow(0 0 4px rgba(0,229,255,0.45))';
    return 'none';
  };

  const handleRegionClick = (muscle: string) => {
    if (interactive && onSelectMuscle) {
      onSelectMuscle(muscle);
    }
  };

  const svgDimensions =
    size === 'sm' ? 'w-12 h-20' : size === 'lg' ? 'w-24 h-40' : 'w-16 h-28';

  const regionClass = interactive
    ? 'cursor-pointer transition-opacity hover:opacity-80'
    : 'transition-colors duration-300';

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div className="flex items-center gap-3">
        {/* FRONT ANATOMICAL SILHOUETTE */}
        <div className="flex flex-col items-center">
          <svg
            className={svgDimensions}
            viewBox="0 0 100 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Head */}
            <circle cx="50" cy="16" r="10" fill="#1E2433" stroke="#334155" strokeWidth="1.5" />

            {/* Shoulders (Delts) */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Shoulders')}
              style={{ filter: getFilter('Shoulders') }}
            >
              <title>Shoulders</title>
              <ellipse cx="28" cy="36" rx="7" ry="6" fill={getFill('Shoulders')} fillOpacity={getOpacity('Shoulders')} stroke="#475569" strokeWidth="1.2" />
              <ellipse cx="72" cy="36" rx="7" ry="6" fill={getFill('Shoulders')} fillOpacity={getOpacity('Shoulders')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Chest (Pectorals) */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Chest')}
              style={{ filter: getFilter('Chest') }}
            >
              <title>Chest</title>
              <rect x="35" y="30" width="14" height="17" rx="3" fill={getFill('Chest')} fillOpacity={getOpacity('Chest')} stroke="#475569" strokeWidth="1.2" />
              <rect x="51" y="30" width="14" height="17" rx="3" fill={getFill('Chest')} fillOpacity={getOpacity('Chest')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Abs (Core) */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Abs')}
              style={{ filter: getFilter('Abs') }}
            >
              <title>Abs</title>
              <rect x="39" y="49" width="22" height="26" rx="4" fill={getFill('Abs')} fillOpacity={getOpacity('Abs')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Biceps */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Biceps')}
              style={{ filter: getFilter('Biceps') }}
            >
              <title>Biceps</title>
              <rect x="20" y="43" width="7" height="17" rx="3.5" fill={getFill('Biceps')} fillOpacity={getOpacity('Biceps')} stroke="#475569" strokeWidth="1.2" />
              <rect x="73" y="43" width="7" height="17" rx="3.5" fill={getFill('Biceps')} fillOpacity={getOpacity('Biceps')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Forearms */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Forearms')}
              style={{ filter: getFilter('Forearms') }}
            >
              <title>Forearms</title>
              <rect x="18" y="62" width="6" height="17" rx="3" fill={getFill('Forearms')} fillOpacity={getOpacity('Forearms')} stroke="#475569" strokeWidth="1.2" />
              <rect x="76" y="62" width="6" height="17" rx="3" fill={getFill('Forearms')} fillOpacity={getOpacity('Forearms')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Quadriceps */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Quadriceps')}
              style={{ filter: getFilter('Quadriceps') }}
            >
              <title>Quadriceps</title>
              <rect x="36" y="78" width="12" height="42" rx="5" fill={getFill('Quadriceps')} fillOpacity={getOpacity('Quadriceps')} stroke="#475569" strokeWidth="1.2" />
              <rect x="52" y="78" width="12" height="42" rx="5" fill={getFill('Quadriceps')} fillOpacity={getOpacity('Quadriceps')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Calves (Front Tibialis/Gastroc) */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Calves')}
              style={{ filter: getFilter('Calves') }}
            >
              <title>Calves</title>
              <rect x="38" y="123" width="9" height="32" rx="4" fill={getFill('Calves')} fillOpacity={getOpacity('Calves')} stroke="#475569" strokeWidth="1.2" />
              <rect x="53" y="123" width="9" height="32" rx="4" fill={getFill('Calves')} fillOpacity={getOpacity('Calves')} stroke="#475569" strokeWidth="1.2" />
            </g>
          </svg>
          <span className="text-[9px] text-slate-400 font-bold tracking-wider uppercase mt-0.5">Front</span>
        </div>

        {/* BACK ANATOMICAL SILHOUETTE */}
        <div className="flex flex-col items-center">
          <svg
            className={svgDimensions}
            viewBox="0 0 100 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Head */}
            <circle cx="50" cy="16" r="10" fill="#1E2433" stroke="#334155" strokeWidth="1.5" />

            {/* Rear Shoulders */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Shoulders')}
              style={{ filter: getFilter('Shoulders') }}
            >
              <title>Shoulders</title>
              <ellipse cx="28" cy="36" rx="7" ry="6" fill={getFill('Shoulders')} fillOpacity={getOpacity('Shoulders')} stroke="#475569" strokeWidth="1.2" />
              <ellipse cx="72" cy="36" rx="7" ry="6" fill={getFill('Shoulders')} fillOpacity={getOpacity('Shoulders')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Back / Lats / Traps */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Back')}
              style={{ filter: getFilter('Back') }}
            >
              <title>Back & Lats</title>
              <rect x="34" y="30" width="32" height="32" rx="5" fill={getFill('Back')} fillOpacity={getOpacity('Back')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Triceps */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Triceps')}
              style={{ filter: getFilter('Triceps') }}
            >
              <title>Triceps</title>
              <rect x="20" y="43" width="7" height="17" rx="3.5" fill={getFill('Triceps')} fillOpacity={getOpacity('Triceps')} stroke="#475569" strokeWidth="1.2" />
              <rect x="73" y="43" width="7" height="17" rx="3.5" fill={getFill('Triceps')} fillOpacity={getOpacity('Triceps')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Glutes */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Glutes')}
              style={{ filter: getFilter('Glutes') }}
            >
              <title>Glutes</title>
              <rect x="36" y="64" width="13" height="16" rx="5" fill={getFill('Glutes')} fillOpacity={getOpacity('Glutes')} stroke="#475569" strokeWidth="1.2" />
              <rect x="51" y="64" width="13" height="16" rx="5" fill={getFill('Glutes')} fillOpacity={getOpacity('Glutes')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Hamstrings */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Hamstrings')}
              style={{ filter: getFilter('Hamstrings') }}
            >
              <title>Hamstrings</title>
              <rect x="36" y="82" width="12" height="38" rx="5" fill={getFill('Hamstrings')} fillOpacity={getOpacity('Hamstrings')} stroke="#475569" strokeWidth="1.2" />
              <rect x="52" y="82" width="12" height="38" rx="5" fill={getFill('Hamstrings')} fillOpacity={getOpacity('Hamstrings')} stroke="#475569" strokeWidth="1.2" />
            </g>

            {/* Calves (Back) */}
            <g
              className={regionClass}
              onClick={() => handleRegionClick('Calves')}
              style={{ filter: getFilter('Calves') }}
            >
              <title>Calves</title>
              <rect x="38" y="123" width="9" height="32" rx="4" fill={getFill('Calves')} fillOpacity={getOpacity('Calves')} stroke="#475569" strokeWidth="1.2" />
              <rect x="53" y="123" width="9" height="32" rx="4" fill={getFill('Calves')} fillOpacity={getOpacity('Calves')} stroke="#475569" strokeWidth="1.2" />
            </g>
          </svg>
          <span className="text-[9px] text-slate-400 font-bold tracking-wider uppercase mt-0.5">Back</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 text-[10px] text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#C6FF00]" /> Primary
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#00E5FF]/70" /> Secondary
        </span>
      </div>
    </div>
  );
};
