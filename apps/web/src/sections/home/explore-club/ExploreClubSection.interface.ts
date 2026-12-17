import type { EXPLORE_CLUB_ITEMS } from './ExploreClubSection.constants';

export interface ExploreTileVisualProps {
  kind: (typeof EXPLORE_CLUB_ITEMS)[number]['visual'];
  memberInitials: string[];
  memberCount: number;
}
