const SECONDS_PER_MINUTE = 60;

export function formatSolveTime(seconds: number): string {
  const minutes = Math.floor(seconds / SECONDS_PER_MINUTE);
  const remainingSeconds = String(seconds % SECONDS_PER_MINUTE).padStart(2, '0');

  return `${minutes}:${remainingSeconds}`;
}
