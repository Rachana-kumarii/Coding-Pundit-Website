import type { ReactNode } from 'react';

export interface SplitHeadingProps {
  children: ReactNode;
  as?: 'h1' | 'h2';
  trigger?: 'load' | 'scroll';
  className?: string;
}
