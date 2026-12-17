import type { EVENT_CATEGORIES } from '../constants/event.constants';

export type EventCategory = (typeof EVENT_CATEGORIES)[number]['value'];
