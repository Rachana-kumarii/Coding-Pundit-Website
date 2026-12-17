import type { ReactNode } from 'react';

export interface TiltProps {
  children: ReactNode;
  maxDegrees?: number;
  className?: string;
}
