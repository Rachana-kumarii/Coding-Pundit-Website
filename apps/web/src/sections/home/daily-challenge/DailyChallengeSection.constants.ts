import type { TopSolver } from '@pundit/contracts';

export const TOP_SOLVERS_LIMIT = 5;

export const TOP_SOLVERS_TITLE = "Today's top solvers";

export const TOP_SOLVERS_LINK_LABEL = 'View all solvers';

export const TOP_SOLVERS_EMPTY_TEXT = "No one has solved today's question yet. Be the first!";

export const SOLVE_STATUS_LABELS: Record<TopSolver['status'], string> = {
  SOLVED: 'Solved',
  ATTEMPTED: 'Attempted',
};
