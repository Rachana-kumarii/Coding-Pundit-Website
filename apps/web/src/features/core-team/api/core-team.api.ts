import { coreTeamMembers } from '../data/core-team.data';
import type { CoreTeamMember } from '../interfaces/core-team-member.interface';

export async function getCoreTeamMembers(): Promise<CoreTeamMember[]> {
  return coreTeamMembers;
}

export async function getCoreTeamMemberBySlug(slug: string): Promise<CoreTeamMember | null> {
  return coreTeamMembers.find((member) => member.slug === slug) ?? null;
}
