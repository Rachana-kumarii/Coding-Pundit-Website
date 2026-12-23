# `lib/` — application infrastructure

Cross-cutting plumbing for this app: the API client, environment parsing and
the animation runtime.

`apiFetch(path, schema)` takes the response schema from `@pundit/contracts` and
validates the body against it, so the app never trusts the API's JSON on faith.

```
lib/
  api/
    api-client.ts              the fetch wrapper; validates every response and
                               renews an expired login once before giving up
    api-client.constants.ts    version prefix, fallback messages
    send-request.ts            one HTTP call, with errors turned into ApiRequestError
    refresh-session.ts         renews the login; parallel callers share one call
    api-request.error.ts       the error it throws
    index.ts
  env/
    env.ts
    index.ts
  gsap/
    gsap.ts                    registers ScrollTrigger, SplitText, TextPlugin once
    gsap.constants.ts          media queries and the intro event name
    use-motion.ts              useGSAP + matchMedia: animation only when motion is OK
    on-intro-done.ts           runs a callback once the home preloader has lifted
    index.ts
  index.ts
```

## Animation

Import GSAP from `@/lib/gsap`, never from `gsap` directly, so plugins are
registered exactly once. `@/lib/gsap` is not re-exported from `@/lib`: it is
client-only, and server code importing `@/lib` should not pull it in.

Write animations with `useMotion(ref, setup)`. It scopes selectors to `ref`,
cleans up on unmount and skips the animation entirely for visitors who prefer
reduced motion, so the markup must already look right without it. Callbacks
that fire later (events, timers) must be wrapped with the `contextSafe` that
`setup` receives, or their tweens escape the cleanup.

**This folder is not `utils/`.** A file called `utils.ts` becomes the place
things go when nobody wants to decide where they belong, and within a term it is
900 lines nobody can safely change. Every module here is a folder named for what
it does, with its types, constants, and errors split into their own files.

## Before adding a module here, check

1. Is it used by only one feature? → put it in that feature's `lib/`.
2. Does it mention a domain concept? → it belongs to that domain, not here.
3. Would the CMS want it identically? → consider a shared package instead.

If it survives all three, it belongs here.

## Environment variables

`env/env.ts` is the only file in the app that reads `process.env`. Reading it at
the point of use means a missing variable surfaces as `undefined` deep inside a
request; reading it here means the problem surfaces once, naming the variable.
One file is also the only way to audit what could leak into the client bundle.
