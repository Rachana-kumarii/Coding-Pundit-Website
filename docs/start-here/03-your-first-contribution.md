# Your first contribution

The whole loop, start to finish. Follow it once and it becomes routine.

---

## 1. Pick an issue

Choose one labelled `good first issue`, or ask a maintainer. **Comment on it to
say you are taking it** — that is how two people avoid building the same thing.

If anything about it is unclear, ask _in the issue_ before you start. Five
minutes there beats a rewrite after review.

## 2. Get the latest code

```bash
git checkout develop
git pull origin develop
```

Always branch from an up-to-date `develop`. Branching from stale code means
resolving conflicts later that you could have avoided entirely.

## 3. Create your branch

```bash
git checkout -b feat/42-homepage-hero-section
```

The format is `<type>/<issue-number>-<short-description>`:

| Type        | For                                    |
| ----------- | -------------------------------------- |
| `feat/`     | A new feature                          |
| `fix/`      | A bug fix                              |
| `docs/`     | Documentation only                     |
| `refactor/` | Restructuring with no behaviour change |
| `test/`     | Adding or fixing tests                 |
| `chore/`    | Tooling, dependencies, config          |

Full rules: [conventions/04-git-workflow.md](../conventions/04-git-workflow.md).

## 4. Write the code

Before you create a file, answer: **where does this belong?**
→ [playbooks/where-does-this-code-go.md](../playbooks/where-does-this-code-go.md)

Before you write a component, **search for an existing one**:

```bash
grep -ri "eventcard" apps/ packages/ --include="*.tsx"
```

Duplicating something that already exists is the most common way this kind of
codebase decays, and it is almost always accidental.

## 5. Commit as you go

```bash
git add .
git commit -m "feat(web): add hero section to homepage"
```

The format is `<type>(<scope>): <subject>` — starts lower case, no full stop.
Scope is the part of the repo you touched: `web`, `cms`, `api`, `ui`,
`contracts`, `db`, `docs`, `repo`, `ci`, `deps`. Acronyms keep their capitals
(`fix(api): handle CORS preflight`).

A commit hook checks this. If it rejects your message, it will tell you why.

Good:

```
feat(web): add hero section to homepage
fix(api): reject expired sessions on refresh
docs(repo): explain the section and feature split
```

Not good:

```
update            (what?)
Fixed stuff.      (which stuff?)
WIP               (then do not commit it yet)
```

Commit in small, working steps. Three focused commits are far easier to review —
and to revert — than one commit containing your whole afternoon.

## 6. Check your work

```bash
pnpm lint
pnpm typecheck
pnpm test
```

`pnpm typecheck` needs `pnpm db:generate` to have run once. `pnpm test` needs the
test database from [local setup](02-local-setup.md#running-api-tests-locally).

All three must pass. CI runs exactly these, so a failure here is a failure there.

Then look at your own diff before anyone else does:

```bash
git diff develop...HEAD
```

You will catch leftover `console.log`s, commented-out experiments, and files you
did not mean to touch. Reviewers notice these, and each one costs you a round
trip.

## 7. Sync with develop

Other people have merged work while you were busy.

```bash
git fetch origin
git rebase origin/develop
```

Rebase replays your commits on top of the latest `develop`, keeping history
readable. If there are conflicts, Git pauses and tells you which files:

```bash
# edit the conflicted files, then
git add <file>
git rebase --continue
```

To abandon a rebase that has gone wrong: `git rebase --abort`. Nothing is lost.

> **Only rebase a branch nobody else is working on.** Rebasing rewrites commit
> ids; if a teammate has your branch checked out, you have just rewritten
> history under them. On a shared branch, `git merge origin/develop` instead.

## 8. Push and open a pull request

```bash
git push -u origin feat/42-homepage-hero-section
```

If you rebased after an earlier push:

```bash
git push --force-with-lease
```

`--force-with-lease` refuses to overwrite commits you have not seen. Plain
`--force` will happily delete a teammate's work. Never use plain `--force`.

On GitHub, open a PR **into `develop`** — never into `main`. Fill in the
template. Take the description seriously: it is the first thing a reviewer
reads, and a clear one gets you a faster, better review.

## 9. Review

An admin reviews your PR — that approval is required to merge, not optional.
Expect changes to be requested; it happens on nearly every PR. It is the
process working, not a judgement of you.

To respond:

```bash
# make the changes
git add .
git commit -m "fix(web): use semantic heading levels in hero"
git push
```

The PR updates automatically. Reply to each comment: "Done", or explain why you
chose differently. A reviewer being wrong is normal; say so, with your reasoning.

Mark conversations resolved once addressed, then re-request review.

## 10. Merge

Once an admin approves it and CI is green, they squash-merge your PR into
`develop`. Your branch is deleted automatically.

```bash
git checkout develop
git pull origin develop
git branch -d feat/42-homepage-hero-section
```

That is one contribution. The next one is the same nine steps.

---

## The short version

```bash
git checkout develop && git pull origin develop
git checkout -b feat/42-short-description
# ... work, committing as you go ...
pnpm format:check && pnpm lint && pnpm typecheck && pnpm test
git fetch origin && git rebase origin/develop
git push -u origin feat/42-short-description
# open PR into develop, fill in the template
```

## Things that trip people up the first time

**Working directly on `develop` or `main`.** Both are protected, so the push
fails. Move your work: `git stash`, branch, `git stash pop`.

**A PR with 40 changed files.** It will not get a good review, because nobody
can hold that much in their head. Split it.

**Committing `.env`.** It is gitignored, but if you force it in, assume any
secret in it is compromised and rotate it.

**Silence for three days.** Push a draft PR and ask. Nobody minds an unfinished
branch; everyone minds a week of invisible work heading the wrong way.

## Next

→ [04-glossary.md](04-glossary.md), then
[architecture/01-overview.md](../architecture/01-overview.md)
