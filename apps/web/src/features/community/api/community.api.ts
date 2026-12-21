import {
  communityTiles,
  placeholderCategories,
  placeholderDiscussions,
} from '../data/community.data';
import type { CommunityTile, Discussion, DiscussionCategory } from '../interfaces';

export async function getCommunityTiles(): Promise<CommunityTile[]> {
  return communityTiles;
}

export async function getDiscussionCategories(): Promise<DiscussionCategory[]> {
  return placeholderCategories;
}

export async function getDiscussions(): Promise<Discussion[]> {
  return placeholderDiscussions;
}
