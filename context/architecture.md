# Architecture and hosting

## Decisions so far

- **Web app**: Cloudflare Pages project `cinerie-app`, live at https://cinerie-app.pages.dev (direct upload, static Expo web export). The separate `cinerie` project is Git-connected and serves the landing page on `cinerie.cc`: never upload the app to it.
- **API and database**: an Oracle Cloud VM (SSH alias `folabuilds`, Ubuntu, arm64). Postgres runs on the same VM.
- **Public address**: a Cloudflare Tunnel on the VM routes `https://api-server.folabuilds.com` to `localhost:3000`, so the API needs no open port.
- **Object storage**: Cloudflare R2 (assumed to be what "Cloudflare Art" meant; confirm). Used for any stored files (images, later audio/clips).
- **Accounts**: GoTrue (Supabase Auth, v2.199.0) on the VM, listening only on localhost with its own database `cinerie_auth`. The API passes through `/auth/signup`, `/auth/token`, `/auth/logout` and `/auth/user`, verifies the JWTs, and scopes every watch to the user. Email and password, open sign-up, no email verification or password reset until a mail service is added.

## Environments

| | Local | Production |
|---|---|---|
| API variables | `api/.env.development` (gitignored) | `/etc/cinerie/api.env` on the VM; `api/.env.production` only to run prod settings from a laptop |
| App variables (public, shipped to the browser) | `app/.env.development` | `app/.env.production` or Cloudflare Pages variables |

Each `api/.env.*.example` lists what is needed.

## Deploying

```bash
bash deploy/setup-server.sh   # once: Node, Postgres, service user, API env file
bash deploy/setup-auth.sh     # GoTrue, its database, secrets, nightly backup
bash deploy/deploy-api.sh     # build, copy, migrate, restart
bash deploy/deploy-web.sh     # build and upload to Cloudflare Pages (needs `wrangler login` once)
```

The API ships as bundled files, so the VM needs only Node and Postgres. The web app's origin must match `CORS_ORIGIN` in `/etc/cinerie/api.env`. Backups are nightly dumps on the same disk; copy them elsewhere before relying on them.

## Repository layout (monorepo)

The repo root is not the React Native project. It is a monorepo with one folder per part:

```
cinerie/
├── context/      knowledge base: ideas, to-dos, decisions, architecture, features/*.md
├── branding/     brand story, identity, board, kit, motifs, sample images (no product code)
├── app/          the React Native (Expo) app, web first. Includes design-system/ (UI spec)
├── landing/      the landing page; uses the brand's fancy pieces
├── api/          the backend API
├── .claude/      project skills (brand-identity, cinerie-design-system)
├── CLAUDE.md     agent instructions
└── README.md
```

- **Workspaces:** pnpm workspaces over `app`, `landing` and `api`, set up in the technical-setup session. Expo in a pnpm monorepo needs care with Metro and hoisting (for example `node-linker=hoisted`); confirm when scaffolding.
- **Shared code:** none to start. If the landing page or API later need shared types or tokens, add a `packages/` folder then.
- **Hosting:** `app` web build on Cloudflare Pages; `landing` can be a Pages site too; `api` and Postgres on the Oracle VM. See above.

## Inside `app/` (source structure)

Familiar from Flutter (`core`, `features`, `tools`), adapted for Expo Router. In Expo Router **`src/app` is routes-only** (every file there becomes a route), so `core`, `features` and `tools` sit beside it, not inside it.

```
app/
├── design-system/       UI design system spec (index.html, tokens.ts); the code version lives in src/core/design
├── src/
│   ├── app/             Expo Router routes only. Thin: read params, render a feature screen.
│   ├── core/            App-wide foundations, no feature knowledge.
│   │   ├── design/
│   │   │   ├── colors/      gray scale + light/dark roles
│   │   │   ├── typography/  fonts + type scale
│   │   │   ├── spacing/     spacing, radius, control sizes
│   │   │   ├── motion/
│   │   │   ├── theme/       ThemeProvider, useTheme
│   │   │   ├── icons/       Icon wrapper over Phosphor
│   │   │   └── components/  primitives/, button/, text-field/, chip/, poster-card/, title-row/, ...
│   │   └── api/  config/  storage/
│   ├── features/<name>/ screens/, components/, hooks/, api/, index.ts
│   └── tools/           pure helpers and generic hooks, no UI
├── app.json  eas.json  package.json  assets/
```

- Import with the `@/` alias (`@/core/design/components`).
- Dependencies point one way: `app` → `features` → `core` / `tools`. `core` never imports `features`. A feature imports another feature only through its `index.ts`.
- Naming follows the Expo default: kebab-case files and folders, a component folder has its root in `index.tsx`.
- **No brand pieces in the app.** The brand's fancy components (beam, light pool, spill, ticket and screen frames, wordmark animation) are built in `landing/`, using the specs and assets in `branding/`.
- If you would rather have everything under `src/app`, Expo Router can be pointed at a different routes folder, but the siblings layout is the default recommendation.

## Constraints

- **No AI spend for now.** No transcription or LLM calls in the product. The taste algorithm should start as non-LLM (statistics, embeddings from free sources, or rules). Users dictate with their own tools (Wispr Flow, Granola).
- Web-first and simple.

## Open questions

- Stack choices (see `todos.md`).
- Auth approach (needed for sending recommendations to people).
- Title metadata source and caching strategy.
