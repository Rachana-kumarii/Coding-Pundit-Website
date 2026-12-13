import { findUserSubmissionStats } from '../repositories/submission.repository';

export async function getUserSubmissionStats(userId: string) {
  const stats = await findUserSubmissionStats(userId);

  const acceptanceRate =
    stats.totalSubmissions === 0
      ? 0
      : Number(((stats.acceptedSubmissions / stats.totalSubmissions) * 100).toFixed(2));

  return {
    ...stats,
    acceptanceRate,
  };
}
