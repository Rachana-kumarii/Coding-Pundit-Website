import type { ReactNode } from 'react';

export interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'start' | 'center';
  tone?: 'default' | 'inverted';
  action?: ReactNode;
}
