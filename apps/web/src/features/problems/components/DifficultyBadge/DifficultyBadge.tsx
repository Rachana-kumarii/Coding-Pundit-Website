import { cn } from '@pundit/ui';

import { DIFFICULTY_CLASSES, DIFFICULTY_LABELS } from '../../constants/difficulty.constants';

import type { DifficultyBadgeProps } from './DifficultyBadge.interface';

export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  return (
    <span
      className={cn(
        'w-fit shrink-0 rounded-full px-2.5 py-1 text-xs font-medium',
        DIFFICULTY_CLASSES[difficulty],
      )}
    >
      {DIFFICULTY_LABELS[difficulty]}
    </span>
  );
}
