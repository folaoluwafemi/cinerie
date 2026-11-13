# Quick logging

**Status:** ready
**Depends on:** none

## Summary
Log every movie and series you've watched with as little friction as possible. This is the heart of the product: if logging is not effortless, nothing downstream works.

## User story
As a viewer, I want to add a title in a couple of keystrokes, so that I can log dozens of titles in one sitting and keep doing it.

## Requirements
- Type-ahead search over titles (movies and series); Enter adds the top result.
- Keyboard-first: add, move to next, undo, without touching the mouse.
- Bulk add: paste a list of titles (one per line) and resolve them in one pass, with a review step for ambiguous matches.
- Mark movie vs series; for series, optional "finished / partial".
- Optional quick rating, skippable. Reason prompts are separate (see [guided-reason-prompts](guided-reason-prompts.md)) and never block adding.
- Instant feedback; adding must feel immediate (optimistic UI).

## Out of scope
- Importing from other services (possible later: Letterboxd, Netflix history).

## Technical notes
- Title metadata from an external source (TMDB likely); cache titles locally in Postgres.
- A `watch_log` row links user, title, optional rating, watched-at.
- De-duplicate: adding an already-logged title should surface it, not create a copy.

## Acceptance criteria
- [ ] A user can add 10 titles in under a minute using only the keyboard.
- [ ] Pasting a list of 20 titles resolves them with a single review screen.
- [ ] Duplicates are detected.

## Open questions
- Metadata source and its terms/rate limits.
