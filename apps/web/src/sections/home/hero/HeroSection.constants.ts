export const HERO_BADGE = 'Official coding club · NIT Arunachal Pradesh';

export const HERO_PRIMARY_CTA = 'Join the club';

export const HERO_SECONDARY_CTA = 'Explore events';

export const HERO_CODE_INDENT_REM = 1.5;

export const HERO_CODE_LINES = [
  {
    id: 'declaration',
    indent: 0,
    tokens: [
      { text: 'const ', tone: 'keyword' },
      { text: 'pundit', tone: 'name' },
      { text: ' = {', tone: 'plain' },
    ],
  },
  {
    id: 'learn',
    indent: 1,
    tokens: [
      { text: 'learn: ', tone: 'plain' },
      { text: "'together'", tone: 'string' },
      { text: ',', tone: 'plain' },
    ],
  },
  {
    id: 'build',
    indent: 1,
    tokens: [
      { text: 'build: ', tone: 'plain' },
      { text: "'real projects'", tone: 'string' },
      { text: ',', tone: 'plain' },
    ],
  },
  {
    id: 'compete',
    indent: 1,
    tokens: [
      { text: 'compete: ', tone: 'plain' },
      { text: "'every month'", tone: 'string' },
      { text: ',', tone: 'plain' },
    ],
  },
  {
    id: 'open-to',
    indent: 1,
    tokens: [
      { text: 'openTo: ', tone: 'plain' },
      { text: "'every student'", tone: 'string' },
      { text: ',', tone: 'plain' },
    ],
  },
  { id: 'close', indent: 0, tokens: [{ text: '};', tone: 'plain' }] },
] as const;

export const HERO_CODE_TONE_CLASSES = {
  keyword: 'text-gold',
  name: 'text-emerald-300',
  string: 'text-emerald-200/80',
  plain: 'text-ink-foreground/80',
} as const;

export const HERO_TERMINAL_FILE = 'pundit.ts';

export const HERO_TYPING_SECONDS_PER_CHARACTER = 0.018;

export const HERO_CHIPS = [
  { id: 'push', label: 'git push origin main', position: '-left-6 -top-5 sm:-left-10' },
  { id: 'complexity', label: 'O(log n)', position: '-left-6 top-1/2 sm:-left-12' },
  { id: 'build', label: 'pnpm build ✓', position: '-bottom-5 right-8 sm:right-12' },
] as const;

export const HERO_PHOTO_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  month: 'short',
  year: 'numeric',
};

export const HERO_MARQUEE_WORDS = [
  'Learn',
  'Build',
  'Compete',
  'Create',
  'Lead',
  'Open source',
  'DSA',
  'Web development',
  'Hackathons',
  'Projects',
] as const;
