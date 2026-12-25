const INDIA_UTC_OFFSET = '+05:30';
const INDIA_UTC_OFFSET_MS = 5.5 * 60 * 60 * 1000;

export function toIndiaDateTimeInput(isoDate: string | null): string {
  if (!isoDate) return '';

  return new Date(new Date(isoDate).getTime() + INDIA_UTC_OFFSET_MS).toISOString().slice(0, 16);
}

export function fromIndiaDateTimeInput(value: string, savedIsoDate: string | null = null): string {
  if (savedIsoDate && value === toIndiaDateTimeInput(savedIsoDate)) return savedIsoDate;

  return new Date(`${value}${INDIA_UTC_OFFSET}`).toISOString();
}
