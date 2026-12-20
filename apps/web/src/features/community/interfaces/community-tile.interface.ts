import type { Route } from 'next';

export interface CommunityTile {
  title: string;
  description: string;
  icon: 'message' | 'help' | 'announcement' | 'team' | 'project' | 'member' | 'event';
  href?: Route;
  available: boolean;
}
