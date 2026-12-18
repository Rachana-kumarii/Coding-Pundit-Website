export const CONTESTS_LIST_EYEBROW = 'Contests';

export const CONTESTS_LIST_TITLE = 'Coding contests';

export const CONTESTS_LIST_DESCRIPTION =
  'Save the date, show up and compete with fellow programmers.';

export const CONTESTS_LIST_EMPTY = {
  upcoming: {
    title: 'Nothing else scheduled',
    description: 'New contests will appear here as soon as they are announced.',
  },
  past: {
    title: 'No past contests yet',
    description: 'Finished contests will be listed here.',
  },
} as const;
