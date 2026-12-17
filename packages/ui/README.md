# @pundit/ui

The shared design system: domain-free, reusable building blocks used by both the
public website and the CMS.

```
src/
  components/
    Badge/  Button/  Card/  EmptyState/  Input/  Label/  Select/
    Button/
      Button.tsx              markup and behaviour
      Button.interface.ts     props
      Button.constants.ts     buttonVariants (class-variance-authority)
      Button.types.ts         ButtonVariantProps, derived from buttonVariants
      index.ts
    index.ts
  lib/
    cn/
      cn.ts
      index.ts
  styles/
    theme.css                 design tokens and animations
  index.ts
```

Components follow the [shadcn/ui](https://ui.shadcn.com) approach — variants with
`class-variance-authority`, classes merged with `cn`, colours from semantic
tokens — but live in this package's folder-per-component layout instead of
being generated into the app.

## One folder per component

Every component is a folder. Props go in `*.interface.ts`, variant definitions
in `*.constants.ts`, markup in the `.tsx`. There are no code comments in this
codebase, so a named constant like `buttonVariants` is how the intent gets
stated.

The `index.ts` is explicit about what leaves the folder: `Button`, its prop
types, and `buttonVariants` — so a Next.js `<Link>` can look like a button
(`className={buttonVariants({ variant: 'outline' })}`) without this package
depending on Next. Raw class strings never leave the folder.

## What belongs here

A component belongs in `@pundit/ui` when **all** of these are true:

- It has no domain knowledge. It does not know what an event or a member is.
- It fetches no data and reads no API.
- Both apps use it, or we are confident both will.
- Its props describe _appearance and behaviour_, not _content meaning_.

Examples: `Button`, `Input`, `Dialog`, `Badge`, `Card`, `Spinner`, `Table`.

## What does NOT belong here

| Thing                  | Where it goes instead                       |
| ---------------------- | ------------------------------------------- |
| `EventCard`            | `apps/web/src/features/events/components/`  |
| `MemberApprovalRow`    | `apps/cms/src/features/members/components/` |
| `SiteHeader`           | `apps/web/src/components/layout/`           |
| `useCurrentUser`       | `apps/cms/src/features/auth/`               |
| Anything fetching data | a feature, in the app that needs it         |

## The promotion rule

**Do not start here.** Build a component inside the feature that needs it. Move
it to `@pundit/ui` only when a _second, unrelated_ place needs the same thing
and the two uses genuinely want the same behaviour.

"Two files import it" is not the test. The test is: _would a change requested by
one caller be wrong for the other?_ If yes, they are two components that happen
to look alike today, and merging them creates a component with a `variant` prop
for every difference.

Because each component is a self-contained folder, promoting it later is a
`git mv` of one directory.

## Styling

Tailwind CSS v4, with tokens in `src/styles/theme.css`. Use semantic token
classes (`bg-card`, `text-muted-foreground`, `bg-primary`), never raw hex values — a hex code in a
component is a design token nobody has named yet.

## Motion

`theme.css` defines `animate-fade-up`, `animate-fade-in`, `animate-float`, and a
`reveal` utility that fades a block in as it scrolls into view (CSS scroll-driven
animation, no JavaScript). Prefix entrance animations with `motion-safe:`;
`reveal` already switches itself off for visitors who prefer reduced motion and
in browsers without scroll-driven animation support.

It also defines `animate-shimmer` (paired with the `text-shimmer` gradient text
utility), `bg-grid` (a hairline grid backdrop), `grain` (a film-grain overlay for
an absolutely positioned layer) and a `--shadow-glow` token.

Scroll-linked and pointer-driven motion (staggered reveals, split headings,
parallax, magnetic buttons) lives in the web app on GSAP, not here: see
`apps/web/src/components/motion/` and `apps/web/src/lib/gsap/`.
