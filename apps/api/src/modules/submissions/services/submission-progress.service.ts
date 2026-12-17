import { findUserProblemProgress } from '../repositories/submission.repository';

export async function getUserProblemProgress(userId: string) {
  return findUserProblemProgress(userId);
}
