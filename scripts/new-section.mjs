#!/usr/bin/env node
import { mkdir, writeFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import { argv, exit } from 'node:process';

import { format, resolveConfig } from 'prettier';

const APPS = { web: 'apps/web', cms: 'apps/cms' };

function usage(message) {
  if (message) console.error(`\n  ${message}\n`);
  console.error(`  Usage: pnpm new:section <page> <slot> [--app web|cms] [--client]

    <page>      the page it belongs to      e.g. home, about, news
    <slot>      the band on that page       e.g. latest-news, hero
    --app       which app (default: web)
    --client    also create a .view.tsx for interactive UI

  Example:
    pnpm new:section home latest-news --client
`);
  exit(1);
}

const args = argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const positional = args.filter((a) => !a.startsWith('--'));
const appFlagIndex = args.indexOf('--app');
const appKey = appFlagIndex === -1 ? 'web' : args[appFlagIndex + 1];

const [page, slot] = positional.filter((a) => a !== appKey);

if (!page || !slot) usage('Both <page> and <slot> are required.');
if (!APPS[appKey]) usage(`Unknown app "${appKey}". Use web or cms.`);

const KEBAB = /^[a-z][a-z0-9-]*$/;
if (!KEBAB.test(page)) usage(`<page> must be kebab-case, got "${page}".`);
if (!KEBAB.test(slot)) usage(`<slot> must be kebab-case, got "${slot}".`);

const pascal = (value) =>
  value
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');
const screaming = (value) => value.replace(/-/g, '_').toUpperCase();

const name = `${pascal(slot)}Section`;
const prefix = `${screaming(slot)}_SECTION`;
const dir = join(APPS[appKey], 'src', 'sections', page, slot);
const isClient = flags.has('--client');

const files = {
  [`${name}.constants.ts`]: `export const ${prefix}_HEADING = '${pascal(slot)
    .replace(/([A-Z])/g, ' $1')
    .trim()}';

export const ${prefix}_EMPTY_MESSAGE = 'Nothing here yet.';
`,

  [`${name}.tsx`]: isClient
    ? `import { EmptyState } from '@pundit/ui';

import { ${prefix}_EMPTY_MESSAGE, ${prefix}_HEADING } from './${name}.constants';
import type { ${pascal(slot)}Item } from './${name}.interface';
import { ${pascal(slot)}View } from './${name}.view';

export async function ${name}() {
  const items: ${pascal(slot)}Item[] = [];

  if (items.length === 0) {
    return (
      <section className="py-24 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <h2 className="text-foreground mb-8 text-3xl font-semibold tracking-tight">
            {${prefix}_HEADING}
          </h2>
          <EmptyState title={${prefix}_EMPTY_MESSAGE} />
        </div>
      </section>
    );
  }

  return <${pascal(slot)}View items={items} />;
}
`
    : `import { EmptyState } from '@pundit/ui';

import { ${prefix}_EMPTY_MESSAGE, ${prefix}_HEADING } from './${name}.constants';

export async function ${name}() {
  const items: unknown[] = [];

  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="text-foreground mb-8 text-3xl font-semibold tracking-tight">
          {${prefix}_HEADING}
        </h2>
        {items.length === 0 && <EmptyState title={${prefix}_EMPTY_MESSAGE} />}
      </div>
    </section>
  );
}
`,

  'index.ts': `export { ${name} } from './${name}';\n`,
};

if (isClient) {
  files[`${name}.interface.ts`] = `export interface ${pascal(slot)}Item {
  id: string;
}

export interface ${pascal(slot)}ViewProps {
  items: ${pascal(slot)}Item[];
}
`;
  files[`${name}.view.tsx`] = `'use client';

import type { ${pascal(slot)}ViewProps } from './${name}.interface';

export function ${pascal(slot)}View({ items }: ${pascal(slot)}ViewProps) {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <ul>
          {items.map((item) => (
            <li key={item.id}>{item.id}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`;
}

try {
  await access(dir);
  usage(`${dir} already exists.`);
} catch {
  void 0;
}

await mkdir(dir, { recursive: true });
await Promise.all(
  Object.entries(files).map(async ([file, contents]) => {
    const filepath = join(dir, file);
    const options = await resolveConfig(filepath);
    await writeFile(filepath, await format(contents, { ...options, filepath }));
  }),
);

console.log(`\n  Created ${dir}\n`);
for (const file of Object.keys(files).sort()) console.log(`    ${file}`);
console.log(`
  Next:
    1. Render it from the page:
         import { ${name} } from '@/sections/${page}/${slot}';
    2. Get data from a feature: import { getThings } from '@/features/<domain>';
    3. pnpm lint && pnpm typecheck

  Guide: docs/playbooks/add-a-news-section.md
`);
