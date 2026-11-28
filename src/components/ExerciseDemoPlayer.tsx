import React from 'react';
import { ExerciseGifCard } from './ExerciseGifCard';

interface ExerciseDemoPlayerProps {
  exerciseId: string;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'card';
}

export const ExerciseDemoPlayer: React.FC<ExerciseDemoPlayerProps> = ({
  exerciseId,
  className = '',
  size = 'md'
}) => {
  return (
    <ExerciseGifCard
      exerciseId={exerciseId}
      size={size}
      className={className}
      showBadge={size === 'lg' || size === 'card'}
    />
  );
};
