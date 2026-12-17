import type { ReactNode } from 'react';

export interface RevealProps {
  children: ReactNode;
  as?: 'div' | 'ul' | 'ol';
  className?: string;
  stagger?: number;
  distance?: number;
}
