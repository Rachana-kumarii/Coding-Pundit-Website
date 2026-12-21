# `plugins/` — cross-cutting concerns

Fastify plugins that apply across modules rather than to one domain.

```
plugins/
  error-handler.plugin.ts
  input-guard.plugin.ts
  judge.plugin.ts
  rate-limit.plugin.ts
  index.ts
```

Planned (Phase 2):

- `auth.plugin.ts` — reads the session cookie, loads the user onto
  `request.user`, and decorates the app with `requireAuth`,
  `requirePermission(...)`, and `requireSuperAdmin`, so a controller declares
  its access level in one line.
- `request-context.plugin.ts` — carries the request id and actor into the audit
  log.

**Rule:** if it is specific to one domain it is not a plugin — it belongs in
that module. A plugin runs for requests that have nothing to do with it, so
every plugin is a cost paid by the whole API.
