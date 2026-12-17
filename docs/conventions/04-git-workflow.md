# Git workflow

## The branches

| Branch                  | Role                                          | Protected |
| ----------------------- | --------------------------------------------- | --------- |
| `main`                  | Production. What is live.                     | Yes       |
| `develop`               | Integration. Where finished work accumulates. | Yes       |
| `<type>/<issue>-<desc>` | Your work                                     | No        |

**Nobody pushes directly to `main` or `develop`.** Not admins either — even a
merge goes through the PR review, not a direct push. Every change arrives by
pull request, so every change has been read by someone other than its author.

```
  feat/42-hero ──┐
  fix/45-nav ────┼──▶ develop ──▶ main ──▶ production
  docs/47-readme ┘      (PRs)     (release PR)
```

### Why an integration branch at all

Plenty of teams work directly on a single trunk, and it works well for them.
Ours has two properties that make `develop` worth the extra step:

- **Volunteer time.** Work lands unevenly, in bursts around exams. `develop`
  lets several half-finished streams settle together before anything touches the
  live site.
- **Learning team.** `main` is the club's public face. One more gate between a
  first-time contributor and production is worth having.

The cost is real: `develop` drifts from `main`, and the two have to be
reconciled at release. We accept it, and we keep releases frequent so the drift
stays small. → [ADR-0009](../decisions/0009-git-branching-strategy.md)

## Branch names

```
<type>/<issue-number>-<short-description>
```

```
feat/42-homepage-hero-section
fix/57-event-date-timezone
docs/61-api-conventions
refactor/64-extract-event-card
test/70-auth-permission-checks
chore/73-bump-next
```

Lower case, hyphens, no spaces. The issue number makes a branch traceable to the
conversation that produced it — six months later, that is the only way to
recover _why_.

## Commits

```
<type>(<scope>): <subject>
```

- **type**: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `style`, `perf`
- **scope**: `web`, `cms`, `api`, `ui`, `contracts`, `db`, `docs`, `repo`, `ci`, `deps`
- **subject**: imperative, starts lower case, no full stop, under 72 characters

Acronyms keep their capitals — `fix(api): handle CORS preflight` and
`chore(deps): bump TypeScript to 5.9` are both fine. Only the _first word_ must
be lower case.

```
feat(web): add upcoming events section to homepage
fix(api): reject expired sessions on refresh
docs(repo): explain the section and feature split
refactor(ui): extract button variant classes
chore(deps): bump next to 16.3.6
```

A commit hook rejects anything that does not match, and says why.

### For a longer explanation, use a body

```
fix(api): prevent role assignment by non-super-admins

The permission check read the role's permissions rather than the actor's,
so a member holding a role that granted content:publish could assign any
role to anyone.

Closes #88
```

Commit messages are how someone reconstructs your reasoning after you have
graduated. Write for that reader.

### Commit small and often

Three focused commits are easier to review — and to revert — than one commit
containing your whole afternoon. Each commit should leave the code working.

## The daily loop

```bash
# Start
git checkout develop
git pull origin develop
git checkout -b feat/42-homepage-hero

# Work
git add .
git commit -m "feat(web): add hero section markup"

# Before pushing
pnpm format:check && pnpm lint && pnpm typecheck && pnpm test

# Sync with what others have merged
git fetch origin
git rebase origin/develop

# Push
git push -u origin feat/42-homepage-hero
```

## Staying in sync

**Rebase daily** if your branch lives longer than a day. A three-day-old branch
has a small conflict; a three-week-old branch has an afternoon of them.

```bash
git fetch origin
git rebase origin/develop
```

### Rebase or merge?

| Situation                                | Use                                      |
| ---------------------------------------- | ---------------------------------------- |
| Your branch, nobody else has it          | `git rebase origin/develop`              |
| Someone else has checked out your branch | `git merge origin/develop`               |
| Bringing a PR into `develop`             | Squash merge (an admin does this)        |
| Bringing `develop` into `main`           | Merge commit (preserves release history) |

**Never rebase a branch someone else is working on.** Rebasing rewrites commit
ids; if a teammate has it checked out, you have rewritten history underneath
them, and untangling that is genuinely unpleasant.

## Resolving conflicts

Git pauses and names the files:

```
CONFLICT (content): Merge conflict in apps/web/src/config/navigation.config.ts
```

Open the file:

```
<<<<<<< HEAD
  { label: 'Events', href: '/events' },
=======
  { label: 'Projects', href: '/projects' },
>>>>>>> your commit
```

Above `=======` is what is already on `develop`; below is yours. **Usually you
want both** — a conflict often just means two people added a line in the same
place. Delete the markers, keep the right result, then:

```bash
git add apps/web/src/config/navigation.config.ts
git rebase --continue
```

Gone wrong? `git rebase --abort` puts everything back. Nothing is lost.

If a conflict is in code you do not understand, **ask the person who wrote the
other side.** Guessing at someone else's logic is how conflicts turn into bugs
that nobody can trace.

## Pushing after a rebase

```bash
git push --force-with-lease
```

Rebasing rewrote your commits, so the remote branch needs replacing.

**`--force-with-lease`, never plain `--force`.** The lease version refuses if
someone has pushed commits you have not seen. Plain `--force` deletes them
without asking.

## After merge

Your branch is deleted on GitHub automatically. Clean up locally:

```bash
git checkout develop
git pull origin develop
git branch -d feat/42-homepage-hero
git remote prune origin
```

Stale branches make `git branch` useless within a semester.

## Releasing

Maintainers only:

1. PR from `develop` into `main`, titled `release: v0.3.0`
2. Description lists what is included
3. Reviewed, CI green
4. **Merge commit**, not squash — a release should keep its individual commits
   so a specific change can be traced or reverted
5. Tag: `git tag -a v0.3.0 -m "Release v0.3.0" && git push origin v0.3.0`

## Hotfixes

Only for something broken in production that cannot wait.

```bash
git checkout main
git pull origin main
git checkout -b hotfix/91-login-crash
# fix, PR into main, merge, tag
```

Then **immediately** merge `main` back into `develop`, or the fix is lost at the
next release — and it will be lost silently.

## Things not to do

| Don't                                 | Why                                                                        |
| ------------------------------------- | -------------------------------------------------------------------------- |
| Commit `.env`                         | Secrets in history are permanent; assume anything committed is compromised |
| Commit `node_modules` or build output | Enormous, generated, gitignored                                            |
| `git push --force` to a shared branch | Deletes other people's commits                                             |
| `git commit -m "fix"`                 | Meaningless to the next reader, who may be you                             |
| Work directly on `develop`            | The push will fail; move your work first                                   |
| Let a branch live for three weeks     | Conflicts compound                                                         |
| Mix unrelated changes in one PR       | Cannot be reviewed well, cannot be reverted cleanly                        |
