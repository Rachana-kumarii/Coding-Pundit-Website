import {
  CalendarDays,
  CircleHelp,
  FolderKanban,
  Megaphone,
  MessageCircle,
  UserRound,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { CommunityTile } from '@/features/community';

export const COMMUNITY_LANDING_EYEBROW = 'Coding Pundit Community';

export const COMMUNITY_LANDING_TITLE = 'Learn together. Build together.';

export const COMMUNITY_LANDING_DESCRIPTION =
  'Ask questions, share knowledge and grow with the Coding Pundit community.';

export const COMMUNITY_LANDING_DISCUSSIONS_CTA = 'Explore discussions';

export const COMMUNITY_LANDING_GITHUB_CTA = 'GitHub';

export const COMMUNITY_TILES_EYEBROW = 'Explore the community';

export const COMMUNITY_TILES_TITLE = 'Find your place here.';

export const COMMUNITY_TILES_DESCRIPTION =
  'Whether you want to ask a question, find collaborators or join an event, there is something for everyone.';

export const COMMUNITY_TILE_COMING_SOON = 'Coming soon';

export const COMMUNITY_TILE_ICONS: Record<CommunityTile['icon'], LucideIcon> = {
  message: MessageCircle,
  help: CircleHelp,
  announcement: Megaphone,
  team: Users,
  project: FolderKanban,
  member: UserRound,
  event: CalendarDays,
};
