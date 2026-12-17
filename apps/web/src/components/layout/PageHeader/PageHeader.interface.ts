import type { ReactNode } from 'react';

export interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}
