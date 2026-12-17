# Coding Pundit

The official digital platform for **Coding Pundit**, the coding club of NIT
Arunachal Pradesh.

A public website for students, visitors, and recruiters, plus a CMS the club
uses to manage it — built as a monorepo, and built deliberately as a learning
project for junior developers.

---

## Quick start

```bash
corepack enable                 # gives you pnpm
git clone <repository-url>
cd coding-pundit
pnpm install

cp apps/web/.env.example apps/web/.env.local
pnpm --filter @pundit/web dev   # http://localhost:3000
```

No database, no Docker, no backend needed to build pages.
Working on the API too? → [docs/start-here/02-local-setup.md](docs/start-here/02-local-setup.md)

## New here?

**Read [Day one](docs/start-here/00-day-one.md). Ten minutes. Nothing else yet.**

This repository has a lot of files and a lot of documentation, because it is
built to outlive the people writing it. None of that is a reading list. You will
work in about four folders, and that page explains them.

Then, before your first ticket:
[Add a section to a page](docs/playbooks/add-a-news-section.md) — a complete
worked example, every file, in order, matching real code in the repo.

When you need more, [docs/](docs/) opens with an "I want to…" table.

---

## What is in the repository

```
apps/
  web/          public website          Next.js + TypeScript
  cms/          admin portal            Next.js + TypeScript
  api/          REST API                Fastify + TypeScript
packages/
  ui/           design system
  contracts/    API schemas — the shared source of truth
  db/           Prisma schema and client (API only)
tooling/        shared TypeScript and ESLint config
docs/           architecture, conventions, decisions, playbooks
```

| Stack      |                                                  |
| ---------- | ------------------------------------------------ |
| Frontend   | Next.js 16, React 19, Tailwind CSS v4            |
| Backend    | Fastify 5, TypeScript                            |
| Database   | PostgreSQL 17, Prisma                            |
| Validation | Zod — one schema, runtime validation _and_ types |
| Monorepo   | pnpm workspaces + Turborepo                      |

Every one of these has an [ADR](docs/decisions/) explaining what else we
considered.

## Commands

```bash
pnpm dev                              # run everything
pnpm new:section <page> <slot>        # scaffold a section folder
pnpm lint                             # ESLint, including architecture boundary rules
pnpm typecheck                        # TypeScript across the repo
pnpm test                             # all tests
pnpm build                            # production build
pnpm format                           # Prettier
```

Run `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test` before you push. CI runs the same
checks, then a production build.

---

## How this repository is designed to work

Three things are worth knowing up front, because they shape everything else.

**Architecture rules are lint rules.** The frontend has layers — routes compose
sections, sections use features, features use primitives — and imports may only
flow downward. ESLint rejects anything else, with a message saying what to do
instead. Architecture that lives only in a document drifts; this version is
still true next year.

**Every folder explains itself.** Wondering what belongs in
`apps/web/src/sections/`? Its README says. That is usually faster than reading
the architecture doc.

**There is no comment in the source.** Deliberately: a comment is not
typechecked, not tested, and rots silently. The explanation lives in a file's
name and suffix (`*.interface.ts`, `*.constants.ts`, `*.data.ts`), in a folder
README, in a lint rule's error message, or in `docs/`.

**Decisions are recorded with their reasoning.** This team turns over yearly.
[docs/decisions/](docs/decisions/) answers _"why is it like this, and can I
change it?"_ — including what we rejected and why.

## Status

**Phase 0 complete** — foundation, conventions, documentation.
**Phase 1 in progress** — the public website.

The API, CMS, authentication, media storage, and deployment are designed in the
docs and scheduled in [docs/roadmap.md](docs/roadmap.md). Knowing which phase we
are in tells you whether a missing piece is a bug or simply not built yet.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). Short version: pick an issue, branch
from `develop`, keep the PR small, open it against `develop`.

Changes will be requested on your PR. That happens on nearly every PR anyone
opens. It is the process working.

## License

Copyright © Coding Pundit, NIT Arunachal Pradesh. All rights reserved.
