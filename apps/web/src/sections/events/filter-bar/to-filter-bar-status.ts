import { FILTER_BAR_STATUS_OPTIONS } from './FilterBarSection.constants';
import type { FilterBarStatus } from './FilterBarSection.types';

export function toFilterBarStatus(value: string): FilterBarStatus {
  return FILTER_BAR_STATUS_OPTIONS.find((option) => option.value === value)?.value ?? 'all';
}
