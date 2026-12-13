import { getUserSubmissionStats } from '@/modules/submissions/services/submission-stats.service';
import { listUserSubmissions } from '@/modules/submissions/services/submission-history.service';

export async function getUserDashboard(userId: string) {
  const [stats, recent] = await Promise.all([
    getUserSubmissionStats(userId),
    listUserSubmissions(userId, {
      page: 1,
      limit: 5,
    }),
  ]);

  return {
    stats,
    recentSubmissions: recent.data,
  };
}
