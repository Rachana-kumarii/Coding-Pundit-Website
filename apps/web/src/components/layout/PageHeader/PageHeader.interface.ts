import type { ReactNode } from 'react';

export interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  size?: 'default' | 'compact';
  children?: ReactNode;
}
