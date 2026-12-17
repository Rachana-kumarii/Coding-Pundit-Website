## What does this change?

<!-- One or two sentences in plain language. A reviewer should understand the
     point before reading any code. -->

Closes #

## Why?

<!-- What problem does this solve? If it is a design decision, say what you
     considered and why you chose this. -->

## How to test it

<!-- Exact steps. "Run the app and look at the homepage" is not enough — say
     which URL, which input, what you expect to see. -->

1.
2.

## Screenshots / recording

<!-- Required for any visible UI change. Include mobile width if the layout
     changes. Delete this section if the change has no UI. -->

## Checklist

- [ ] Branch is up to date with `develop`
- [ ] `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, and `pnpm test` pass locally
- [ ] Code sits in the right layer (route / section / feature / component / package)
- [ ] No code comments — the explanation is in a name, a file suffix, or `docs/`
- [ ] Each file has one responsibility, named by its suffix (`*.interface.ts`, `*.schema.ts`, `*.constants.ts`, ...)
- [ ] No magic numbers or inline copy — named in a `*.constants.ts`
- [ ] I searched for an existing component or helper before writing a new one
- [ ] New API shapes are defined in `@pundit/contracts`, not duplicated
- [ ] UI works at mobile width and is usable with a keyboard
- [ ] Docs updated if this changes a convention or a decision

## Anything reviewers should look at closely?

<!-- Name the part you are unsure about. A PR that says "I am not certain about
     the caching in X" gets a much more useful review than one that says
     nothing — and it is not a sign of weakness, it is how the work gets better. -->

## Breaking changes

<!-- Database migration? Renamed contract field? Changed env var? Say so here,
     and say what other people need to do after pulling. Otherwise: "None." -->
