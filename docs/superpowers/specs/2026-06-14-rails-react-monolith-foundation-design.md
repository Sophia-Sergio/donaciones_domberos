# Design — "Quilpué Responde" Rails + React Monolith Foundation

**Date:** 2026-06-14
**Status:** Approved
**Project:** Portal de Donaciones "Quilpué Responde" — Campaña Carro Escala Mecánica (Cuerpo de Bomberos de Quilpué)

## Context

A complete React SPA prototype of the donation portal exists in
`handoff/código-actualizado/` (global-`React`/Babel style, no ES modules). The
full production requirements (RF-01…RF-14: real Webpay/Flow/Mercado Pago
payments, recurring subscriptions, transactional emails, SII Ley 21.440
certificates, bank-transfer reconciliation, admin panel, real-time feed) form a
large production system requiring multiple sub-projects.

**This spec scopes the foundation only:** a Dockerized Rails monolith serving
React via Vite, a Makefile (build / up / specs), the prototype frontend ported
in, and a minimal donations backend (no real payments). RF-* features beyond
this are explicitly deferred to later sub-projects.

## Decisions

- **Stack:** Ruby 3.4 + Rails 8 (latest stable patch pinned at build time and
  recorded here once built). All execution in Docker; host Ruby is irrelevant.
- **React integration:** `vite_rails` (Vite + HMR), React mounted into a
  Rails-rendered HTML shell — a true monolith, no separate frontend server in
  production.
- **Database:** PostgreSQL 16 (own container).
- **Real-time:** ActionCable backed by Solid Cable on Postgres (Rails 8
  default, no Redis).
- **Testing:** RSpec + factory_bot for the backend.

## Architecture

### 1. Docker / local dev
- `Dockerfile` (dev): `ruby:3.4-slim` base + Node 20 + build deps for `pg` and
  Vite.
- `docker-compose.yml`:
  - `db`: `postgres:16`, named volume for data, healthcheck.
  - `web`: runs `bin/dev` (Foreman/`Procfile.dev` → Rails server on `:3000` +
    Vite dev server on `:3036` with HMR). Volumes mount source and persist
    `bundle` + `node_modules`. Depends on `db` being healthy.
- `.dockerignore`, `.env` (DB credentials, referenced by compose).

### 2. Rails monolith + React (vite_rails)
- Root controller renders the HTML shell. React mounts into it via
  `vite_react_refresh_tag` + `vite_javascript_tag 'application'`.
- Frontend source in `app/frontend/`.

### 3. Frontend port (`handoff/código-actualizado/` → `app/frontend/`)
- Convert global-`React`/Babel prototype into ES-module React components:
  - `app.jsx` → entrypoint mounting `<App/>`.
  - `shared.jsx`, `sections.jsx`, `scene.jsx` → modules with imports/exports.
- **Drop** `tweaks-panel.jsx` (prototype-only, "no requerido en producción").
- Rewire campaign total + live feed to read from the Rails API instead of the
  `simulateLive` mock (mock retained as a dev-only fallback, off by default).
- Static assets (escudo, etc.) → `app/frontend/assets/`.

### 4. Minimal donations backend (no real payments)
- **Models:**
  - `Campaign`: `goal_clp` (default 800_000_000), `status` (`active` / `won`),
    persistent victory state. Raised total computed from donations.
  - `Donation`: `amount_clp`, `donor_name`, `anonymous` (bool), `channel`
    (online / transfer / company), `label` (`in_campaign` / `out_of_campaign`),
    `status`. Minimum donation **$3.000 CLP** (per v4.0 changes).
- **API:**
  - `GET /api/campaign` — totals, progress, status.
  - `GET /api/donations` — feed (recent donations, respecting anonymity).
  - `POST /api/donations` — record a donation (creates a record only; **no**
    payment gateway).
- **Real-time:** ActionCable `DonationsChannel`. A new donation broadcasts the
  donation + updated totals; React updates counter, progress bar, feed, and the
  Hero scene live (RF-05/RF-10 mechanic minus payments). The victory crossing
  ($800M reached) fires once and is persistent; afterwards new donations are
  labeled `out_of_campaign` and do not alter the victory scene or counter.
- Migrations + `seeds.rb` (one active campaign + a few sample donations).

### 5. Specs (RSpec + factory_bot)
- Model specs: `Donation` validations (min $3.000, anonymity, channel, label);
  `Campaign` progress + victory transition.
- Request specs: the three API endpoints.
- Channel spec: the broadcast on donation creation.

### 6. Makefile
- `build` — build images.
- `up` — start containers.
- `down` — stop containers.
- `setup` — build + db create/migrate/seed.
- `specs` — run RSpec in the web container.
- `logs`, `console`, `sh`, `restart` — convenience targets.

## Data flow

1. Visitor loads `/` → Rails renders shell → React mounts, fetches
   `GET /api/campaign` and `GET /api/donations` to render counter, progress,
   scene, and feed.
2. `POST /api/donations` creates a `Donation` → after_create broadcasts over
   `DonationsChannel`.
3. Subscribed React clients receive the broadcast → animate a coin in the Hero
   scene, bump the counter/progress, prepend to the feed/ticker.
4. If the new total crosses $800M, the campaign transitions to `won` (once);
   victory state is persistent for all later visitors and post-meta donations
   are labeled `out_of_campaign`.

## Error handling
- `POST /api/donations` validates amount (>= $3.000) and returns 422 with errors
  on failure; below minimum or invalid channel is rejected without side effects.
- API returns JSON errors; the frontend surfaces a retry affordance (matches the
  prototype's reject/retry behavior, sans real charge).

## Out of scope (later sub-projects)
Real Webpay/Flow/Mercado Pago integration; recurring monthly subscriptions;
transactional emails (confirmation, boleta de honor, agradecimientos); SII
Ley 21.440 certificate generation; end-of-campaign mass certificates;
bank-transfer reconciliation tray; admin panel; legal page content (provided by
the mandante).
