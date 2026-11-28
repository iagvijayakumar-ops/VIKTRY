import React, { useState } from 'react';
import { getExerciseMedia } from '../lib/exercise-media';
import { Dumbbell } from 'lucide-react';

interface ExerciseDemoPlayerProps {
  exerciseId: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ExerciseDemoPlayer: React.FC<ExerciseDemoPlayerProps> = ({ 
  exerciseId, 
  className = '', 
  size = 'md' 
}) => {
  const media = getExerciseMedia(exerciseId);
  const [hasError, setHasError] = useState(false);

  const dimensions = 
    size === 'sm' ? 'w-16 h-16 rounded-xl' :
    size === 'lg' ? 'w-full h-64 rounded-3xl' : 'w-24 h-24 rounded-2xl';

  if (hasError) {
    return (
      <div className={`${dimensions} bg-[#161A24] border border-white/10 flex flex-col items-center justify-center p-2 text-rose-400 ${className}`}>
        <Dumbbell className="w-6 h-6 opacity-60" />
        <span className="text-[10px] mt-1 font-semibold">Form Demo</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#090B10] border border-white/15 ${dimensions} ${className} group`}>
      <img
        src={media.gifUrl}
        alt="Exercise Form Animation"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
      <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-md text-[9px] font-bold text-[#C6FF00]">
        LIVE DEMO
      </div>
    </div>
  );
};
