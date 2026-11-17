# To-dos

## Open

- [ ] Technical setup: pnpm workspaces over `app`, `landing`, `api`; Expo in `app/` with the `src/{app,core,features,tools}` structure (see architecture.md); Railway/Postgres/R2 (next session).
- [ ] Build the UI component library ([spec](features/ui-component-library.md), design in `app/design-system/`).
- [~] Landing page v1 built (static, in `landing/`; app URL, wordmark animation and deploy still to do): uses the brand's fancy pieces (beam, light pool, spill, grade, ticket and screen frames, wordmark animation). Board: `branding/board.html`.
- [ ] Finish logo exports: chair-i wordmark SVG, intro animation updated to chair 7.

- [ ] Confirm TMDB commercial licensing ([data-sources.md](data-sources.md)).
- [ ] Choose API framework and ORM (frontend is decided: Expo / React Native).
- [ ] Brand: review and refine the story and visual identity ([branding/](../branding/README.md)).
- [ ] Scaffold repo: web app, API server, Postgres schema.
- [ ] Set up Railway project (API, web, Postgres) and Cloudflare R2 bucket.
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
