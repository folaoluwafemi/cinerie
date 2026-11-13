# Architecture and hosting

## Decisions so far

- **API server**: Railway.
- **Web app**: Railway. Static assets may later move to Cloudflare Pages.
- **Database**: Postgres on Railway. For local dev, Postgres runs on the laptop.
- **Object storage**: Cloudflare R2 (assumed to be what "Cloudflare Art" meant; confirm). Used for any stored files (images, later audio/clips).
- **Later**: migrate to an Oracle VM when the product is stable.

## Why Railway

Fast to set up, free tier for the first month, and easy to leave. To keep the move to Oracle painless:

- Containerise services (Dockerfile per service).
- All config via environment variables, no Railway-specific code.
- Use plain Postgres, no vendor extensions.
- Access R2 through its S3-compatible API.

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
- **Hosting:** `app` web build and `landing` can each be a Railway service or a Cloudflare Pages site; `api` on Railway. See above.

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
