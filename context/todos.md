# To-dos

## Open

- [x] Technical setup (local): pnpm workspaces over `app` and `api`, Expo web app and Hono API run locally. Still to do: deploy, R2. Original note: pnpm workspaces over `app`, `landing`, `api`; Expo in `app/` with the `src/{app,core,features,tools}` structure (see architecture.md); Railway/Postgres/R2 (next session).
- [ ] Build the UI component library ([spec](features/ui-component-library.md), design in `app/design-system/`).
- [~] Landing page v1 built (static, in `landing/`; app URL, wordmark animation and deploy still to do): uses the brand's fancy pieces (beam, light pool, spill, grade, ticket and screen frames, wordmark animation). Board: `branding/board.html`.
- [ ] Finish logo exports: chair-i wordmark SVG, intro animation updated to chair 7.

- [x] Create a TMDB API key and keep it in a local env file ([data-sources.md](data-sources.md)).
- [ ] Build the title-data provider layer with TMDB as the first provider.
- [ ] Before any public or paid launch: sort out poster rights and TMDB permission, or swap providers.
- [x] API framework and ORM: Hono + `pg` with plain SQL for now; revisit an ORM if the schema grows.
- [ ] Brand: review and refine the story and visual identity ([branding/](../branding/README.md)).
- [ ] Scaffold repo: web app, API server, Postgres schema.
- [ ] Set up the Cloudflare R2 bucket (when files need storing).
- [x] Landing: link the repo to Cloudflare Pages (root directory `landing`, no build). Live at https://cinerie.cc (2026-12-16).
- [ ] Landing: add `www.cinerie.cc` as a Pages custom domain.
- [x] Landing: serve images from `assets.cinerie.cc` (the `cinerie-assets` R2 bucket). Images were uploaded 2026-12-16; re-run `scripts/upload-landing-assets.mjs cinerie-assets` before June 2027 (TMDB cache limit).
- [ ] Build quick-logging MVP ([spec](features/quick-logging.md)).
- [ ] Build genre library view ([spec](features/genre-library.md)).
- [ ] Daily goal + reminders ([spec](features/daily-goals-and-reminders.md)).
- [ ] Build watches and fuzzy dates: the `watch` table, range parsing, display ([spec](features/watches-and-fuzzy-dates.md)).
- [ ] Build ranking duels: duel screen, binary-insertion placing, endless mode, Movies/Series filter ([spec](features/ranking-duels.md)).
- [ ] Design the ranking scoring method (Elo-style vs repeated insertion) and the minimum logged titles before duels appear.
- [ ] Design the history timeline and pick the first stats ([spec](features/history-timeline.md)).
- [ ] Confirm the comment-section shape (public thread per title) before building ([spec](features/title-comments.md)).
- [ ] Update the UI component library: the logging sheet still shows an inline reason prompt (paused), and a duel screen component is needed ([spec](features/ui-component-library.md)).
- [~] Paused: draft the bank of guided reason prompts ([spec](features/guided-reason-prompts.md)).

## Done

- [x] Create README and context folder.
- [x] Brand story, identity, board and kit (`branding/`).
- [x] UI design system: tokens and component sheet (`app/design-system/`).
- [x] Guard the API with an access token before any public deploy (real accounts later).
- [x] Deploy: API and Postgres on the VM, web app at https://cinerie-app.pages.dev.
- [ ] Give the app a domain (for example app.cinerie.cc) and update `CORS_ORIGIN` on the VM to match.
- [ ] Copy database backups off the VM.
- [x] Real accounts with GoTrue (email and password).
- [ ] Add an email (SMTP) service to GoTrue: verification and password reset.
