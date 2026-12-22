export interface HomeStats {
  members: number;
  problemsSolved: number;
  events: number;
  projects: number;
}

export interface HomeStatItem {
  key: keyof HomeStats;
  label: string;
}

export interface HomeStatsSectionProps {
  stats?: HomeStats | null;
}
