export interface CoreTeamMember {
  name: string;
  slug: string;
  designation: 'Lead' | 'Developer';
  initials: string;
  bio: string;
  branch: string | null;
  avatarUrl: string | null;
  github: string | null;
  linkedin: string | null;
  email: string | null;
}
