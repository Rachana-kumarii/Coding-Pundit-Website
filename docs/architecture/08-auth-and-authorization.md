# Authentication and authorization

**Status: designed. Implementation is Phase 2** — see [roadmap.md](../roadmap.md).

This is the most security-sensitive part of the platform. Read it fully before
touching anything in `apps/api/src/modules/auth/` or `plugins/auth.ts`.

## Four separate questions

The single most important idea here is that these are **four different
questions**, and we model them separately even where the code eventually sits
side by side.

| #   | Question                    | Concept                      | Where it lives                 |
| --- | --------------------------- | ---------------------------- | ------------------------------ |
| 1   | Who is this?                | **Authentication**           | `User.passwordHash`, `Session` |
| 2   | Are they allowed in at all? | **Account status**           | `User.status`                  |
| 3   | What may they do?           | **Authorization**            | `Role` → `RolePermission`      |
| 4   | Who decides 2 and 3?        | **Administrative authority** | `User.isSuperAdmin`            |

Collapsing any two produces a specific bug:

- **1 + 2 merged** → a suspended member still has a valid session, because
  "logged in" and "allowed" were the same flag.
- **2 + 3 merged** → approving someone silently grants permissions, and removing
  their role locks them out entirely.
- **3 + 4 merged** → whoever can edit roles can grant themselves anything. This
  is the classic privilege-escalation hole, and it is why we model authority as
  a separate thing rather than a very powerful permission.

## 1. Authentication

### Registration

A member registers with their full name, institute email, password, roll number,
branch, and current study year.

- Email must end in `@nitap.ac.in`. This is a weak first filter, not the real
  gate — anyone at the institute could sign up. The real gate is approval.
- The roll number is normalized to uppercase, must match the selected branch,
  and is unique to one account. Branch and study year are validated against the
  shared contract before they are stored.
- Password: minimum 12 characters. Length beats complexity theatre; a
  memorable passphrase is stronger than `P@ssw0rd!` and less likely to be reused.
- Hashed with **Argon2id**. Never MD5, SHA-256, or anything fast — a fast hash
  is a fast hash for an attacker with a stolen database too.
- The new account starts as `PENDING`. It cannot sign in yet.

### Sessions

We use **server-side sessions with httpOnly cookies**, not JWTs.
→ [ADR-0005](../decisions/0005-session-based-authentication.md)

- On login: generate a random token, store its SHA-256 hash as a `Session` row,
  set the raw token as a cookie.
- Cookie flags: `httpOnly` (JavaScript cannot read it, so XSS cannot steal it),
  `Secure` in production, `SameSite=Lax`, with an expiry.
- Only the _hash_ is stored, so a leaked database backup does not hand over live
  sessions.
- On logout: delete the row.

**Why not JWTs:** a stateless token cannot be revoked. When a Super Admin
suspends an account, access must stop _now_ — not in fifteen minutes when a
token expires. Since that requirement forces a database lookup anyway, the
statelessness that makes JWTs attractive buys us nothing and costs us a footgun.

Sessions are deleted when: the user logs out, the account is suspended, roles
change materially, or the password changes.

## 2. Account status

```
PENDING ──approve──▶ ACTIVE ──suspend──▶ SUSPENDED
   │                    ▲                    │
   └──reject──▶ REJECTED└───reactivate───────┘
```

Only `ACTIVE` accounts can authenticate. A `PENDING` login attempt returns
`ACCOUNT_PENDING_APPROVAL` so the member knows to wait rather than assuming
their password is wrong.

Status changes are Super Admin only, and every one writes an audit entry.

## 3. Authorization

### Roles are data; permissions are code

This is the core of the model.

**Roles live in the database.** President, Vice President, Secretary, Technical
Lead, Events Lead, Internship Coordinator, T&P Coordinator — and whatever next
year's committee invents. The club's structure changes annually and must not
require a deploy.

**Permissions live in code**, in `PERMISSIONS` in `@pundit/contracts`. A
permission is only real if code checks it, and code has to contain the string
`content:publish` for the check to exist at all. A permission in the database
that nothing checks is a lie told to an administrator.

A role is a named bundle of permissions. So:

- New position next year → a database row, done in the CMS in a minute.
- New _capability_ → a code change and a code review, which is exactly the
  scrutiny a new capability deserves.

### Current permissions

| Permission        | Allows                                    |
| ----------------- | ----------------------------------------- |
| `content:read`    | View content in the CMS, including drafts |
| `content:write`   | Create and edit drafts                    |
| `content:publish` | Make content live on the public site      |
| `content:delete`  | Delete content                            |
| `media:upload`    | Upload images and documents               |
| `media:delete`    | Delete media                              |
| `members:read`    | View the member directory                 |
| `audit:read`      | Read the audit log                        |

Users may hold several roles; their effective permissions are the union.

### Why `content:write` and `content:publish` are separate

So a new member can be given real work on day one without being trusted with the
public homepage on day one. Without the split, "let them edit the events page"
and "let them change the live site" are the same grant.

## 4. Administrative authority

**Only the Super Admin can:**

- approve or reject an account
- suspend or reactivate an account
- create, edit, or delete a role
- change which permissions a role grants
- assign or revoke a user's roles
- grant or remove Super Admin

**None of these is a permission.** There is no `roles:assign` in the catalogue.

If there were, it could be bundled into a role, and anyone holding that role
could grant themselves everything. Instead these actions check
`user.isSuperAdmin`, a column with **no API endpoint that writes it** — it is set
by the seed script or a deliberate manual migration.

The distinction matters: we have not made escalation _hard to do_, we have made
it _impossible to express_. A carefully-checked permission is one refactor away
from being checked wrongly. A capability the API cannot perform stays impossible.

### Enforcement rules

Even though rule 1 covers it, the implementation holds all five. Defence in
depth means a single mistake is not a breach.

1. Role and approval endpoints require `isSuperAdmin`. No exceptions, no
   permission-based alternative path.
2. Nobody may grant a permission they do not themselves hold.
3. Nobody may change their own roles, status, or Super Admin flag — even the
   Super Admin. Self-modification is how a mistake becomes irreversible.
4. `isSuperAdmin` is never settable through any endpoint.
5. Every privileged action writes an `AuditLog` row: who, what, to whom, when.

## Where checks happen

```
Browser ──▶ CMS UI check ──▶ API route preHandler ──▶ service check ──▶ DB
            (courtesy)        (the real boundary)      (invariants)
```

**The UI check is a courtesy.** Hiding a button stops a member being confused by
an action they cannot take. It stops nothing else — a devtools console is all it
takes to call the API directly.

**The API check is the security boundary.** A UI check with no matching API
check is a security bug, and reviewers treat it as one.

In route files, authorization is declared in `preHandler`:

```ts
app.post(
  '/:id/publish',
  { preHandler: [app.requireAuth, app.requirePermission(PERMISSIONS.CONTENT_PUBLISH)] },
  handler,
);

app.post('/members/:id/approve', { preHandler: [app.requireAuth, app.requireSuperAdmin] }, handler);
```

Declared, not buried. A reviewer can see the access level of every route by
skimming the file — and a missing check becomes visible by its absence.

## Bootstrapping the first Super Admin

Chicken and egg: approvals need a Super Admin, and the first Super Admin cannot
approve themselves.

Resolved by the seed script (`packages/db/prisma/seed.ts`). Sign up on the site
first, then run `pnpm --filter @pundit/db seed` and enter that email. The script
makes the account `ACTIVE` with `isSuperAdmin: true`. A maintainer runs it once,
at deployment.

## Testing requirements

Every endpoint that checks authorization needs tests for **both** outcomes.
A test suite that only proves the allowed case passes tells you nothing about
whether the denial works — and the denial is the security-relevant half.

Required cases:

- not signed in → 401
- signed in, lacking the permission → 403
- signed in, holding the permission → success
- non-Super-Admin calling an admin endpoint → 403
- attempting to modify one's own roles → 403

## Related

- [ADR-0005](../decisions/0005-session-based-authentication.md) — sessions over JWTs
- [ADR-0006](../decisions/0006-super-admin-authority.md) — authority as a flag
- [conventions/07-security.md](../conventions/07-security.md)
