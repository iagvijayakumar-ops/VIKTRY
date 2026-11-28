import React, { useState } from 'react';
import { getExerciseMedia } from '../lib/exercise-media';
import { Dumbbell } from 'lucide-react';

interface ExerciseGifCardProps {
  exerciseId: string;
  customMediaUrl?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'card';
  className?: string;
  showBadge?: boolean;
  onClick?: () => void;
}

export const ExerciseGifCard: React.FC<ExerciseGifCardProps> = ({
  exerciseId,
  customMediaUrl,
  size = 'md',
  className = '',
  showBadge = false,
  onClick
}) => {
  const media = getExerciseMedia(exerciseId);
  const [srcStage, setSrcStage] = useState<'local' | 'cdn' | 'fallback'>('local');

  const sizeClasses =
    size === 'xs'
      ? 'w-14 h-14 rounded-xl'
      : size === 'sm'
      ? 'w-[72px] h-[72px] rounded-2xl'
      : size === 'md'
      ? 'w-24 h-24 rounded-2xl'
      : size === 'card'
      ? 'w-full h-48 rounded-2xl'
      : 'w-full h-64 rounded-3xl';

  const currentSrc =
    customMediaUrl ||
    (srcStage === 'local' ? media.localGif : media.cdnFallback);

  const handleImageError = () => {
    if (srcStage === 'local' && media.cdnFallback) {
      setSrcStage('cdn');
    } else {
      setSrcStage('fallback');
    }
  };

  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden bg-white/95 ring-1 ring-white/20 shadow-inner flex items-center justify-center select-none ${sizeClasses} ${
        onClick ? 'cursor-pointer group' : ''
      } ${className}`}
    >
      {srcStage !== 'fallback' ? (
        <img
          src={currentSrc}
          alt={`${media.name} animated demonstration`}
          loading="lazy"
          onError={handleImageError}
          className="w-full h-full object-contain p-1 contrast-105 transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full bg-[#161A24] flex flex-col items-center justify-center p-2 text-[#C6FF00]">
          <Dumbbell className="w-6 h-6 opacity-80" />
          <span className="text-[9px] mt-1 font-bold text-slate-300 text-center line-clamp-1">
            {media.targetMuscle}
          </span>
        </div>
      )}

      {/* Subtle dark vignette rim so bright GIF stage blends seamlessly into Obsidian Liquid Glass */}
      <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-black/15 pointer-events-none" />

      {showBadge && (
        <div className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-md bg-[#090B10]/85 backdrop-blur-md border border-white/15 text-[9px] font-black tracking-wider text-[#C6FF00] uppercase">
          GIF
        </div>
      )}
    </div>
  );
};
