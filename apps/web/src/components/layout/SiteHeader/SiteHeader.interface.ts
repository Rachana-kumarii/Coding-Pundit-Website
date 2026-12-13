export interface SiteHeaderProps {
  userName: string | null;
  onLogout: () => Promise<boolean>;
  sessionError: string | null;
}
