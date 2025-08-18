# SAAS Product Dashboard

Opinionated Next.js 14 + Supabase template with authenticated navbar gating and a responsive project dashboard.

## Key files

- [app/layout.tsx](app/layout.tsx)
- [app/dashboard/page.tsx](app/dashboard/page.tsx)
- [components/nav-gate.tsx](components/nav-gate.tsx)
- [components/hide-on-path.tsx](components/hide-on-path.tsx)
- [supabase/supabase.setup/db.tsx](supabase/supabase.setup/db.tsx)

## Features

- Auth-gated navbar: hidden on /signin and /login and when logged out.
- Responsive dashboard with Recently Opened and searchable grid.
- Centralized Supabase client configured once in [supabase/supabase.setup/db.tsx](supabase/supabase.setup/db.tsx).
- Shadcn/ui components installed for core UI primitives.
- Strict TypeScript + ESLint.

## Requirements

- Node 18+
- Supabase project with OAuth providers configured (Google/GitHub)

## Setup

1. Install deps

```bash
npm install
```

2. Environment variables

Create .env.local at project root:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

3. Run dev server

```bash
npm run dev
```

## Project structure

```text
app/
  layout.tsx          # global shell and navbar gating
  page.tsx            # landing
  dashboard/...
  signin/...
  login/...
components/
  nav-gate.tsx        # auth session gate for navbar
  hide-on-path.tsx    # route-based visibility gate
  ui/...
supabase/
  supabase.setup/db.tsx
```

## Auth model

- Navbar is composed via route gate then auth gate.
- Route gate hides on ['/signin','/login'].
- Auth gate renders when a Supabase session exists.
- See [components/nav-gate.tsx](components/nav-gate.tsx) and [components/hide-on-path.tsx](components/hide-on-path.tsx).

## Dashboard UX

- LRU recently opened (max 6), deduped by project id.
- Project grid supports search by name, description, tags.
- Defensive render for nullish fields.
- See [app/dashboard/page.tsx](app/dashboard/page.tsx).

## Scripts

```bash
npm run dev     # start next dev server
npm run build   # build production
npm run start   # start production server
```

## Linting and formatting

```bash
npm run lint
```

## Deployment

- Vercel (recommended). Configure env vars in project settings.
- Supabase URL and Anon key must be provided as NEXT_PUBLIC_*.

## Troubleshooting

- Navbar visible on auth pages?
  - Confirm paths list in [components/hide-on-path.tsx](components/hide-on-path.tsx) includes '/signin' and '/login'.
- Navbar visible while logged out?
  - Confirm [components/nav-gate.tsx](components/nav-gate.tsx) subscription and getUser work, and env vars are set.
- Dashboard empty?
  - Verify 'projects' table and 'user_id' filter; env vars configured.

## Contributing

- Standard PR flow, conventional commits.

## License

MIT
