import type { ReactNode } from 'react';

export interface MarqueeProps {
  children: ReactNode;
  pixelsPerSecond?: number;
  className?: string;
}
