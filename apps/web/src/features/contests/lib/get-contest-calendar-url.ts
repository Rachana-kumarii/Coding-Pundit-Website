import type { Contest } from '../interfaces/contest.interface';

function toCalendarDate(isoDate: string): string {
  return new Date(isoDate).toISOString().replace(/[-:]|\.\d{3}/g, '');
}

export function getContestCalendarUrl(contest: Contest): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: contest.title,
    details: contest.description,
    location: contest.platform,
    dates: `${toCalendarDate(contest.startsAt)}/${toCalendarDate(contest.endsAt)}`,
    ctz: 'Asia/Kolkata',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
