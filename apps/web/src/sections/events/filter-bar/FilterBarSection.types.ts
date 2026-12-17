import type { FILTER_BAR_STATUS_OPTIONS } from './FilterBarSection.constants';

export type FilterBarStatus = (typeof FILTER_BAR_STATUS_OPTIONS)[number]['value'];
