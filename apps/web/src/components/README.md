# `components/` — app-wide shared components

Components used across this app that are **not** tied to any one domain and
**not** generic enough for the design system.

```
components/
  layout/
    ContentColumn/      the centred, padded column every band sits in
    FooterSignoff/      'use client' — the footer wordmark and back-to-top button
    InlineScript/       a <script> that runs while the HTML parses, before first paint
                        (Next's "preventing flash before hydration" pattern)
    LogoMark/           the club mascot mark as inline SVG; tone="light" for dark backgrounds
    PageHeader/         the top band of an inner page
    Preloader/          once-per-session boot screen; render it from the home page only.
                        Its PRELOADER_SCRIPT runs via InlineScript in the root layout <head>,
                        so the preloader is decided before anything paints
    SiteFooter/
    SiteHeader/         'use client' — floating nav, sliding indicator, scroll progress
    SiteLogo/
    index.ts
  motion/               'use client' animation wrappers, all built on @/lib/gsap
    DotField/           cursor-reactive dot canvas for a hero background
    Magnetic/           pulls its child toward the pointer
    Marquee/            seamless horizontal loop; slows on hover and focus
    ParallaxMedia/      a <figure> that unclips and drifts as it scrolls
    ProgressLine/       vertical line that fills as its parent scrolls past
    Reveal/             staggers its direct children in on scroll
    ScrambleText/       decodes a short label from scrambled letters on scroll
    SplitHeading/       h1/h2 whose words rise in on scroll or after the intro
    SpotlightCard/      Card with a pointer-following glow border
    Tilt/               3D tilt toward the pointer
    index.ts
  section/
    SectionHeader/      eyebrow, title, description for a band
    index.ts
  index.ts
```

## One folder per component

Each component gets its own folder, holding the component and whatever belongs
only to it:

```
ComponentName/
  ComponentName.tsx              markup and behaviour
  ComponentName.interface.ts     props
  ComponentName.constants.ts     class maps, defaults, copy
  index.ts                       the public surface
```

Create the support files only when there is something to put in them. A
component with three props and no class map is just `ComponentName.tsx` and
`index.ts`.

The folder is what makes a component movable: promoting it to `@pundit/ui` later
is `git mv` of one directory, not hunting for the four files that belong to it.

## Motion

Reach for a `motion/` wrapper before writing animation code in a section. They
take server-rendered children, so a section can stay a server component and
still animate: wrap the grid in `<Reveal>`, not each card in its own client
component.

Keep motion quiet: small distances, short durations, `power3.out` easing, and
no animation on an element that a CSS transition or animation already moves.
Two systems driving the same `transform` fight each other and stutter.

Every wrapper renders the final, static state for visitors who prefer reduced
motion. A new wrapper must do the same: put its animation inside `useMotion`
from `@/lib/gsap`, which only runs under `prefers-reduced-motion:
no-preference`.

## The three-way test

| Question                                               | Answer → home                   |
| ------------------------------------------------------ | ------------------------------- |
| Does it know what an Event/Member/Project is?          | `features/<domain>/components/` |
| Is it generic, domain-free, and wanted by the CMS too? | `packages/ui`                   |
| Otherwise — site-wide, but specific to this site       | **here**                        |

## Rules

- No domain imports. ESLint rejects `@/features/*` and `@/sections/*` from this
  folder. If your component needs to know about events, it is not shared code —
  it is an events component that has wandered.
- No data fetching.
- Prefer props over context.
