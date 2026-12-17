export interface Contest {
  id: string;
  slug: string;
  title: string;
  platform: string;
  description: string;
  startsAt: string;
  endsAt: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  registrationUrl: string | null;
}
