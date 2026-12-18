import type { Event } from '../interfaces/event.interface';

export const placeholderEvents: Event[] = [
  {
    id: '1',
    slug: 'intro-to-open-source',
    title: 'Intro to Open Source',
    summary: 'Make your first pull request, from forking a repo to getting it merged.',
    category: 'workshop',
    startsAt: '2026-10-12T10:00:00.000Z',
    location: 'Seminar Hall, NIT Arunachal Pradesh',
    coverImageUrl: null,
  },
  {
    id: '2',
    slug: 'dsa-sprint-round-1',
    title: 'DSA Sprint — Round 1',
    summary: 'A two-hour competitive programming round open to all years.',
    category: 'competition',
    startsAt: '2026-10-26T13:30:00.000Z',
    location: 'Computer Centre Lab 2',
    coverImageUrl: null,
    type: 'Contest',
    audience: 'All years',
    seatsLeft: 40,
    registrationOpen: true,
    registrationUrl: '/register',
    detailsUrl: '/events',
  },
];
