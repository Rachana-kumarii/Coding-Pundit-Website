import type { CurrentUser } from '@pundit/contracts';

export interface SiteHeaderProps {
  currentUser: CurrentUser | null;
  onLogout: () => Promise<boolean>;
  sessionError: string | null;
}
