import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export interface HighlightCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  children?: ReactNode;
}
