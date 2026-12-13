# Local setup

Getting the project running on your machine.

## What you need

| Tool    | Version    | Notes                                        |
| ------- | ---------- | -------------------------------------------- |
| Node.js | 22 LTS     | `.nvmrc` pins it — run `nvm use` in the repo |
| pnpm    | 10+        | `corepack enable` (ships with Node)          |
| Git     | any recent |                                              |
| Docker  | any recent | Only needed for the API and database         |

**Use pnpm, not npm or yarn.** This is a workspace repo: npm will resolve
dependencies differently, write a `package-lock.json` that conflicts with our
lockfile, and produce bugs that only appear on your machine.

```bash
corepack enable
node -v    # should print v22.x
pnpm -v    # should print 10.x or newer
```

## Install

```bash
git clone <repository-url>
cd coding-pundit
pnpm install
```

`pnpm install` installs for every app and package at once. You never run it
inside `apps/web/`.

## Working on the public website only

This is most first tasks, and it needs no database:

```bash
cp apps/web/.env.example apps/web/.env.local
pnpm --filter @pundit/web dev
```

Open <http://localhost:3000>.

## Working on the API

```bash
# 1. Start PostgreSQL
docker compose up -d postgres

# 2. Configure the API
cp apps/api/.env.example apps/api/.env
cp packages/db/.env.example packages/db/.env

# 3. Generate the typed Prisma client (needed before anything typechecks)
pnpm db:generate

# 4. Apply migrations
pnpm db:migrate

# 5. Run it
pnpm --filter @pundit/api dev
```

Check it: <http://localhost:4000/api/v1/health>

## Running everything

```bash
docker compose up -d postgres
pnpm dev
```

| App            | URL                   |
| -------------- | --------------------- |
| Public website | http://localhost:3000 |
| CMS            | http://localhost:3001 |
| API            | http://localhost:4000 |

## Running API tests locally

API tests use a separate `coding_pundit_test` database. Create it once and apply
all migrations to it before running the tests. In PowerShell:

```powershell
docker compose up -d postgres
docker compose exec postgres createdb -U pundit coding_pundit_test
$env:DATABASE_URL = "postgresql://pundit:pundit@localhost:5432/coding_pundit_test?schema=public"
corepack pnpm --filter @pundit/db migrate:deploy
corepack pnpm --filter @pundit/api test
Remove-Item Env:DATABASE_URL
```

If `createdb` says the database already exists, continue with the migration
command. Re-run `migrate:deploy` after adding a migration; it safely applies
only migrations that have not run yet. Never point test commands at a
production database.

## Commands you will use

Run these from the repository root:

| Command                         | What it does                                       |
| ------------------------------- | -------------------------------------------------- |
| `pnpm dev`                      | Every app in watch mode                            |
| `pnpm --filter @pundit/web dev` | Just one app                                       |
| `pnpm lint`                     | ESLint, including the architecture boundary rules  |
| `pnpm typecheck`                | TypeScript across the whole repo                   |
| `pnpm test`                     | All tests                                          |
| `pnpm format`                   | Prettier, writes changes                           |
| `pnpm build`                    | Production build of everything                     |
| `pnpm db:generate`              | Regenerate the Prisma client after a schema change |
| `pnpm db:migrate`               | Create and apply a migration                       |
| `pnpm db:studio`                | Browse the database in a GUI                       |

**Run `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test` before you push.** CI runs
the same checks, then a production build. Catching it locally takes two minutes; catching it in CI
costs a round trip and a notification to everyone watching the PR.

## Environment files

Each app has its own `.env.example` listing what it needs, with comments.

- Copy the example, fill in real values, never commit the result — `.gitignore`
  covers `.env` and `.env.*` except the examples.
- **If you add a new variable, add it to `.env.example` in the same commit.**
  Otherwise the next person clones the repo and gets a crash with no clue what
  is missing. This is the most common way to break a teammate's setup.
- Secrets never go in the example file. Put a placeholder and say how to
  generate one.

## When it goes wrong

**`Cannot find module '@pundit/ui'`**
`pnpm install` from the root. You probably installed inside an app folder.

**Type errors mentioning `@prisma/client`**
Run `pnpm db:generate`. The Prisma client is generated code and is not committed.

**`ECONNREFUSED ... 5432`**
Postgres is not running: `docker compose up -d postgres`. If it is running,
`docker compose logs postgres` will say why it is unhappy.

**Port already in use**
Something else is on 3000/3001/4000. `lsof -i :3000` to find it.

**Lint fails on an import**
Read the message — it names the rule and what to do instead. That is an
architecture boundary, not a style nit. See
[architecture/03-frontend-architecture.md](../architecture/03-frontend-architecture.md).

**Still stuck?** Ask in the team channel with: what you ran, the full error, and
what you already tried. That gets you an answer in minutes instead of hours.

## Next

→ [03-your-first-contribution.md](03-your-first-contribution.md)
