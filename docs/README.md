# Coding Pundit — documentation

Everything you need to work on this project. **You do not need to read it all.**
It is ordered so you can read only as far as your current task requires.

---

## New to the project? Start here

**Do not read this index top to bottom.** It is a reference, not a reading list.

**Required reading is three pages, about twenty minutes:**

|        |                                                                                        | Time   |
| ------ | -------------------------------------------------------------------------------------- | ------ |
| **1.** | [Day one](start-here/00-day-one.md) — the one idea, and how to run the site            | 4 min  |
| **2.** | [Add a section to a page](playbooks/add-a-news-section.md) — a real task, every file   | 12 min |
| **3.** | [Your first contribution](start-here/03-your-first-contribution.md) — branch to merged | 5 min  |

After those you can build a section and get it merged. That is the bar.

**Then keep three pages open as lookup tables** — consult, do not read:
[Where does this code go?](playbooks/where-does-this-code-go.md) ·
[Naming](conventions/01-naming.md) ·
[Glossary](start-here/04-glossary.md)

Everything below is reference. It exists so the answer is written down when you
need it, not so you read it first.

---

## I want to…

|                                      | Go to                                                                  |
| ------------------------------------ | ---------------------------------------------------------------------- |
| add a section to a page              | [Add a section](playbooks/add-a-news-section.md)                       |
| add a new page / URL                 | [Add a page](playbooks/add-a-page.md)                                  |
| add a domain (events, gallery, team) | [Add a feature](playbooks/add-a-feature.md)                            |
| add an API endpoint                  | [Add an API endpoint](playbooks/add-an-api-endpoint.md)                |
| work out where a file belongs        | [Where does this code go?](playbooks/where-does-this-code-go.md)       |
| see what a page should look like     | [Wireframes](design/wireframes.md)                                     |
| name a file, folder, or component    | [Naming](conventions/01-naming.md)                                     |
| create a branch or write a commit    | [Git workflow](conventions/04-git-workflow.md)                         |
| open or review a pull request        | [Pull requests and review](conventions/05-pull-requests-and-review.md) |
| get the project running              | [Local setup](start-here/02-local-setup.md)                            |
| look up a word                       | [Glossary](start-here/04-glossary.md)                                  |
| know what is built and what is not   | [Roadmap](roadmap.md)                                                  |

---

## Reference

### Understanding the system

| Doc                                                                                    | What you get                                 |
| -------------------------------------------------------------------------------------- | -------------------------------------------- |
| [architecture/01-overview.md](architecture/01-overview.md)                             | The whole system in one page                 |
| [architecture/03-frontend-architecture.md](architecture/03-frontend-architecture.md)   | The layers, and why imports flow one way     |
| [architecture/04-sections-and-features.md](architecture/04-sections-and-features.md)   | The distinction that matters most day to day |
| [architecture/02-monorepo.md](architecture/02-monorepo.md)                             | The three workspace roots                    |
| [architecture/05-cms-architecture.md](architecture/05-cms-architecture.md)             | The admin portal                             |
| [architecture/06-backend-architecture.md](architecture/06-backend-architecture.md)     | The API                                      |
| [architecture/07-database.md](architecture/07-database.md)                             | Schema and migrations                        |
| [architecture/08-auth-and-authorization.md](architecture/08-auth-and-authorization.md) | Accounts, roles, permissions                 |
| [architecture/09-api-conventions.md](architecture/09-api-conventions.md)               | URLs, responses, status codes                |
| [architecture/10-storage-and-media.md](architecture/10-storage-and-media.md)           | File uploads (future)                        |
| [architecture/11-deployment.md](architecture/11-deployment.md)                         | Servers and Docker (future)                  |

### How we write code

| Doc                                                                                        | What you get                                    |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| [conventions/01-naming.md](conventions/01-naming.md)                                       | File suffixes, folders, components              |
| [conventions/02-typescript-and-code-style.md](conventions/02-typescript-and-code-style.md) | TypeScript rules, and why there are no comments |
| [conventions/03-imports-and-exports.md](conventions/03-imports-and-exports.md)             | Barrels, aliases, module boundaries             |
| [conventions/04-git-workflow.md](conventions/04-git-workflow.md)                           | Branches, commits, rebasing                     |
| [conventions/05-pull-requests-and-review.md](conventions/05-pull-requests-and-review.md)   | What must pass, how to review                   |
| [conventions/06-testing.md](conventions/06-testing.md)                                     | What to test, what not to                       |
| [conventions/07-security.md](conventions/07-security.md)                                   | Rules by what you are building                  |

### Why things are the way they are

[decisions/](decisions/) — Architecture Decision Records. Read one when you want
to know why a rule exists, or before proposing a change to it.

### What comes next

[roadmap.md](roadmap.md) — what is built, what is next, what is deliberately
deferred. Worth a skim: it tells you whether a missing piece is a bug or simply
not built yet.

---

## Three shortcuts worth knowing

**Every source folder has its own README.** If you are in
`apps/web/src/sections/` wondering what belongs there, the answer is in
`apps/web/src/sections/README.md`. That is usually faster than coming here.

**The linter explains itself.** Our architecture rules are ESLint rules with
written messages. If an import is rejected, the error says what to do instead.

**The homepage is the worked example.** `apps/web/src/app/page.tsx` and the
sections it composes demonstrate the whole frontend architecture in a few dozen
lines. Both shapes are there: `upcoming-events` is a plain server section,
`latest-news` is one split into a server half and an interactive client half.
[Add a section](playbooks/add-a-news-section.md) walks through the second one
file by file.

**There is a generator.** `pnpm new:section <page> <slot>` creates a section
folder with the right files and names, so you never start from an empty
directory.

---

## Keeping these docs honest

Documentation that lies is worse than none, because people trust it and then get
burned. If you find something out of date, fix it in the PR where you noticed —
a docs fix does not need its own issue.

If you changed a convention, the docs change is part of the work, not a
follow-up. Reviewers will ask.
