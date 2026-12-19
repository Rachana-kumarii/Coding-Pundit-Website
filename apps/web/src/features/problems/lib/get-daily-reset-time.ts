const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export function getDailyResetTime(now: number = Date.now()): string {
  const nextIstDay = Math.floor((now + IST_OFFSET_MS) / DAY_MS) + 1;

  return new Date(nextIstDay * DAY_MS - IST_OFFSET_MS).toISOString();
}
