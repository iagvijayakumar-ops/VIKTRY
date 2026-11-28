import React from 'react';

interface BodyMapPreviewProps {
  muscleGroup: string;
  className?: string;
}

export const BodyMapPreview: React.FC<BodyMapPreviewProps> = ({ muscleGroup, className = '' }) => {
  const isChest = muscleGroup === 'Chest' || muscleGroup === 'Shoulders' || muscleGroup === 'Triceps';
  const isBack = muscleGroup === 'Back' || muscleGroup === 'Biceps';
  const isLegs = muscleGroup === 'Quadriceps' || muscleGroup === 'Hamstrings' || muscleGroup === 'Calves' || muscleGroup === 'Glutes';

  return (
    <div className={`relative flex items-center justify-center p-2 rounded-2xl bg-white/5 border border-white/10 ${className}`}>
      {/* Simplified glowing SVG anatomical silhouette */}
      <svg className="w-12 h-16" viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Head */}
        <circle cx="50" cy="18" r="12" fill="#202430" stroke="#475569" strokeWidth="2" />
        {/* Torso */}
        <rect x="35" y="35" width="30" height="45" rx="6" fill="#202430" stroke="#475569" strokeWidth="2" />
        {/* Chest Highlight */}
        {isChest && <ellipse cx="50" cy="46" rx="11" ry="8" fill="#C6FF00" opacity="0.9" filter="drop-shadow(0 0 6px #C6FF00)" />}
        {/* Back Highlight */}
        {isBack && <rect x="38" y="38" width="24" height="36" rx="4" fill="#00E5FF" opacity="0.9" filter="drop-shadow(0 0 6px #00E5FF)" />}
        {/* Legs */}
        <rect x="38" y="85" width="10" height="50" rx="4" fill={isLegs ? "#C6FF00" : "#202430"} stroke="#475569" strokeWidth="2" />
        <rect x="52" y="85" width="10" height="50" rx="4" fill={isLegs ? "#C6FF00" : "#202430"} stroke="#475569" strokeWidth="2" />
      </svg>
      <span className="absolute bottom-1 text-[9px] font-bold text-[#C6FF00] tracking-tighter uppercase">{muscleGroup}</span>
    </div>
  );
};
