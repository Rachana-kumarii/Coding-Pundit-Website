# Pull requests and code review

## What a pull request is for

A PR is not a formality on the way to merging. It is where the team reads each
other's work, where knowledge spreads, and where a wrong turn gets caught while
it is still cheap to undo.

If you are new here: **changes will be requested on your PR.** That happens on
nearly every PR anyone opens, maintainers included. It is the process working.

## Before you open one

- [ ] `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test` pass
- [ ] Branch is rebased on the latest `develop`
- [ ] You read your own diff (`git diff develop...HEAD`)
- [ ] No leftover `console.log`, commented-out experiments, or unrelated files
- [ ] Docs updated if you changed a convention

Reading your own diff first is the highest-value habit on this list. You will
catch a third of what a reviewer would have, in two minutes.

## Size

**Aim for under 400 changed lines.** A large PR does not get a thorough review —
it gets an approving glance, because nobody can hold 2,000 lines in their head.

Ways to split:

- Refactoring first, behaviour change second — two PRs
- Contracts and types first, implementation second
- One feature per PR, even if you built three in one sitting

If it genuinely cannot be split, say so in the description and point reviewers
at the parts that matter.

## The description

The template asks for what, why, how to test, and screenshots. Fill it in
properly — it is the first thing a reviewer reads, and a good description gets
you a faster and better review.

Two sections people skip and should not:

**"Anything reviewers should look at closely?"** Naming the part you are unsure
about is not weakness. It directs attention where it is most useful and gets you
a real answer instead of a rubber stamp.

**"Breaking changes."** A migration, a renamed contract field, a new environment
variable — anything that means a teammate has to do something after pulling.
Missing this is how someone loses an hour to a broken local setup.

## What must pass before merge

1. **CI green.** Format, lint, typecheck, test, build. No exceptions — a red CI
   that gets merged teaches everyone that CI is optional.
2. **An approving review from an admin.** CODEOWNERS requires it on every
   path — there is no change small enough to skip it.
3. **All conversations resolved.**
4. **Branch up to date with `develop`.**

## Who reviews

**Two roles, one direction of flow.** Maintainers write the code and open the
PRs. Admins review, approve, and merge. Every PR needs an admin's approval —
`.github/CODEOWNERS` makes it a requirement GitHub enforces, not a courtesy.

A maintainer cannot approve another maintainer's PR to satisfy this — GitHub
only counts a review from someone CODEOWNERS names, which here is admins only.
That is deliberate: it keeps one consistent standard across the codebase
instead of each maintainer holding themselves to a different bar.

**Anyone may still comment.** Requiring an admin's approval does not mean
maintainers should stay quiet on each other's PRs — a second pair of eyes
before an admin even looks is how problems get caught earlier and how people
learn the codebase. Comment freely; just know the merge gate is the admin
review.

One practical consequence: the admin team is small. If you expect to need a
same-day merge, say so in the PR and ping them directly — do not open it Friday
evening and assume it lands.

## If you are reviewing

### What to look for, in order

1. **Correctness.** Does it do what it claims? What happens with empty data, an
   error, a slow network?
1. **Self-explanation.** There are no comments, so the code has to carry it: are
   names specific, are magic values named, is each file doing one thing its
   suffix describes? A file you cannot follow is a review comment, not something
   to fix with a comment.
1. **Placement.** Is it in the right layer? A section doing data fetching, a
   shared component that knows about events, a route with business logic in it.
1. **Duplication.** Does something like this already exist? This is the one
   reviewers catch that authors cannot — you know parts of the codebase they
   have not read.
1. **Security**, for anything touching auth, permissions, user input, or
   uploads. Is the check server-side? Is input validated?
1. **Clarity.** Could someone who joins next year read this?
1. **Tests.** Is the risky part covered? Are the authorization denials covered?

Formatting is Prettier's job. Do not spend a review comment on it.

### How to write a comment

Be specific, and say why:

```
❌ "This is wrong."
✅ "This fetches inside the map, so a list of ten events makes ten requests.
    Could we load them once in the section and pass them down?"

❌ "Bad naming."
✅ "`data` is hard to follow three lines down — `upcomingEvents` would read
    better."
```

Mark what is optional:

- **blocking** — must change before merge
- **suggestion** — take it or leave it
- **question** — you are trying to understand, not requesting a change
- **nit** — trivial, feel free to ignore

Prefixing a comment with `nit:` costs you one word and saves an author from
guessing whether they are allowed to disagree.

**Say what is good.** A reviewer who only ever points at problems makes people
dread PRs. If someone found a clean solution, say so.

### Turnaround

Aim to review within a day. A PR sitting for a week goes stale, conflicts, and
discourages the person who opened it. If you cannot get to it, say so in the
thread so someone else picks it up.

## If you are being reviewed

**Respond to every comment.** "Done", or an explanation of why you chose
differently.

**Disagreeing is fine and often right.** Reviewers are sometimes wrong, and they
sometimes lack context you have. Say so with your reasoning:

> "I kept the fetch here because the section needs the count for the heading.
> Moving it up would mean passing both the list and the count."

If the discussion goes more than two rounds, talk to each other directly. Async
comments are a bad medium for design disagreements — five minutes of
conversation settles what six comments will not.

**Push fixes as new commits.** Do not force-push during review; it destroys the
"changes since your last review" view and makes the reviewer start over.

**Re-request review** once you have addressed everything. Reviewers are not
watching for your push.

## Merging

**Admins merge**, once their review approves it and CI is green. **Squash
merge** into `develop`, so `develop` reads as one entry per change. The PR
title becomes the commit message — which is why it must follow the commit
convention.

Your branch is deleted automatically.

## After merge

Keep an eye out for a few hours. If something breaks, the person who wrote it is
the fastest to fix it — and reverting is a normal, blameless outcome, not a
failure:

```bash
git revert <commit-sha>
```

Revert first, understand after. A broken `develop` blocks everyone.
