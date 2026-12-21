# Day one

**Read this page. Nothing else yet.** Ten minutes.

There are a lot of files in this repository, and a lot of documentation. That is
normal for a real project, and it is not something you have to absorb before you
can be useful. You will touch about four folders in your first month.

If you take one thing from this page, take the picture below.

---

## The only idea you need today

A page is made of **sections** stacked on top of each other. A section gets its
data from a **feature**.

```
   ┌─────────────────────────────────┐
   │  Page  (app/page.tsx)           │   a URL. Lists sections. ~10 lines.
   │  ┌───────────────────────────┐  │
   │  │ Section: latest news      │──┼──▶ Feature: news
   │  ├───────────────────────────┤  │     (what a news article is,
   │  │ Section: hero             │  │      and where to get one)
   │  ├───────────────────────────┤  │
   │  │ Section: upcoming events  │──┼──▶ Feature: events
   │  └───────────────────────────┘  │
   └─────────────────────────────────┘
```

Open [`apps/web/src/app/page.tsx`](../../apps/web/src/app/page.tsx) right now. It
is the homepage, and it is about fifteen lines. That is not a simplified
example — that is the real file, and it is meant to stay that short.

**Sections are yours.** Most of your work is building one section: a band of a
page, in its own folder, that nobody else is editing at the same time.

---

## The four folders you will actually use

Everything lives under `apps/web/src/`:

| Folder        | What it is                           | How often you will touch it       |
| ------------- | ------------------------------------ | --------------------------------- |
| `app/`        | the pages (URLs)                     | rarely — one line per new section |
| `sections/`   | the bands of each page               | **this is where you work**        |
| `features/`   | what an Event or a News article _is_ | sometimes                         |
| `components/` | header, footer, shared bits          | rarely                            |

The rest of the repository — `apps/api`, `apps/cms`, `packages/db` — is the
backend and the admin tool. **You do not need them to build pages.** They are
not part of your first task, or your fifth.

---

## Get it running

```bash
corepack enable
pnpm install
cp apps/web/.env.example apps/web/.env.local
pnpm --filter @pundit/web dev
```

Open <http://localhost:3000>. No database, no Docker, no backend. If something
goes wrong, [02-local-setup.md](02-local-setup.md) has the fixes.

---

## Now do something

Open `apps/web/src/sections/home/hero/HeroSection.tsx` and change the button
text. Save. The browser updates.

That is the loop. You found a section, you changed it, it worked. Everything
else on this page is detail around that.

---

## When you get a real task

Say the task is _"add a news section to the homepage"_. Here is the entire
answer, and you can follow it without understanding the rest of the repo:

```bash
pnpm new:section home latest-news
```

That creates the folder with the right files and names. (`latest-news` already
exists in this repo, so use another name if you want to try it.) Then you write the
markup, and add one line to `app/page.tsx`.

**That exact task is written out line by line, with every file, in
[Add a section to a page](../playbooks/add-a-news-section.md).** It is the one
document worth reading before your first real ticket. The code it describes is
really in the repo, so you can open it alongside.

---

## Two rules that will save you

**1. Look before you build.** The thing you need often exists.

```bash
grep -ri "newscard" apps/web/src
```

**2. If you are not sure where a file goes, ask or guess small.** Put it in the
most specific place that works — inside your section. Moving it out later takes
two minutes. Putting it in a shared folder too early is the mistake that is hard
to undo, and your reviewer will tell you either way.

---

## Things you do NOT need to know yet

Genuinely. Nobody expects these from you, and no first task requires them.

- How the API works, or Fastify, or Prisma
- Authentication, roles, or permissions
- Docker, deployment, MinIO, nginx
- The CMS
- What an ADR is

They are documented because the project will need them later, not because you
are behind for not knowing them. Documentation existing is not a reading list.

---

## Where to go next

**Two more pages and you have read everything that is required. Seventeen
minutes.**

| When                           | Read                                                          | Time   |
| ------------------------------ | ------------------------------------------------------------- | ------ |
| Before your first ticket       | [Add a section to a page](../playbooks/add-a-news-section.md) | 12 min |
| Before your first pull request | [Your first contribution](03-your-first-contribution.md)      | 5 min  |

After those three, you can build a section and get it merged. That is the bar.

### Keep these open, do not read them

They are lookup tables. Consult them mid-task; do not sit down and read them.

| When you are stuck on       | Open                                                                |
| --------------------------- | ------------------------------------------------------------------- |
| where a file belongs        | [Where does this code go?](../playbooks/where-does-this-code-go.md) |
| what to call something      | [Naming](../conventions/01-naming.md)                               |
| a word you do not recognise | [Glossary](04-glossary.md)                                          |

### Everything else

The rest of [docs/](../README.md) is reference: the API, the database, auth,
deployment, and the reasoning behind each decision. It is written down so the
answer exists when you need it — **not so that you read it first**.

You are not behind for not having read it. Read a page when a task makes you
need it.
