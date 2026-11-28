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
      ? 'w-14 h-14'
      : size === 'sm'
      ? 'w-[72px] h-[72px]'
      : size === 'md'
      ? 'w-24 h-24'
      : size === 'card'
      ? 'w-full h-48'
      : 'w-full h-64';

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
      style={{
        borderRadius: 'var(--radius-control, 12px)',
        borderColor: 'var(--border-color, rgba(255,255,255,0.15))',
        borderWidth: 'var(--border-width, 1px)',
        borderStyle: 'var(--border-style, solid)'
      }}
      className={`relative overflow-hidden bg-white rounded-[var(--radius-control)] border border-[var(--border-color)] shadow-inner flex items-center justify-center select-none ${sizeClasses} ${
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
        <div
          className="w-full h-full flex flex-col items-center justify-center p-2"
          style={{
            backgroundColor: 'var(--bg-elevated, #161A24)',
            color: 'var(--accent-primary, #C6FF00)'
          }}
        >
          <Dumbbell className="w-6 h-6 opacity-80" />
          <span
            className="text-[9px] mt-1 font-bold text-center line-clamp-1"
            style={{ color: 'var(--text-secondary, #94A3B8)' }}
          >
            {media.targetMuscle}
          </span>
        </div>
      )}

      {showBadge && (
        <div
          className="absolute bottom-1.5 right-1.5 px-2 py-0.5 text-[9px] font-black tracking-wider uppercase"
          style={{
            backgroundColor: 'var(--bg-elevated, #090B10)',
            color: 'var(--accent-primary, #C6FF00)',
            borderRadius: 'var(--radius-control, 6px)',
            border: '1px solid var(--border-color, rgba(255,255,255,0.15))'
          }}
        >
          GIF
        </div>
      )}
    </div>
  );
};
