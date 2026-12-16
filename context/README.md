# Context

Knowledge base for Cinerie. Drop anything relevant here so an agent or collaborator can pick it up cold.

## Layout

- `ideas.md`: loose ideas, unsorted. Add freely.
- `todos.md`: running to-do list.
- `architecture.md`: hosting and stack decisions.
- `decisions.md`: short log of decisions made and why.
- Sibling folders at the repo root: `../branding/` (brand story, identity, board, kit), `../app/` (the RN app; its UI design system is `../app/design-system/`), `../landing/` and `../api/`.
- `data-sources.md`: where title data comes from (TMDB for now, swappable).
- `features/`: one markdown file per feature, built from `features/_TEMPLATE.md`.

## Conventions

- New feature → copy `features/_TEMPLATE.md` to `features/<kebab-name>.md`.
- Set the `Status` line at the top (`idea`, `ready`, `in-progress`, `done`, `deferred`).
- A feature file should be self-contained enough that an agent can implement it without further chat.
- Move finished to-dos to the "Done" section of `todos.md` rather than deleting.

## Feature index

| Feature | Status |
|---|---|
| [ui-component-library](features/ui-component-library.md) | ready |
| [quick-logging](features/quick-logging.md) | ready |
| [watches-and-fuzzy-dates](features/watches-and-fuzzy-dates.md) | ready |
| [ranking-duels](features/ranking-duels.md) | ready |
| [genre-library](features/genre-library.md) | ready |
| [daily-goals-and-reminders](features/daily-goals-and-reminders.md) | ready |
| [history-timeline](features/history-timeline.md) | idea |
| [taste-algorithm](features/taste-algorithm.md) | idea |
| [send-recommendations](features/send-recommendations.md) | idea |
| [title-comments](features/title-comments.md) | idea |
| [mood-based-suggestions](features/mood-based-suggestions.md) | idea |
| [guided-reason-prompts](features/guided-reason-prompts.md) | deferred (paused) |
| [clip-discovery](features/clip-discovery.md) | deferred |
| [voice-notes](features/voice-notes.md) | deferred |
