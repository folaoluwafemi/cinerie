# Quick logging

**Status:** ready
**Depends on:** [watches-and-fuzzy-dates](watches-and-fuzzy-dates.md) (what a "watch" is)

## Summary
Log every movie and series you've watched with as little friction as possible. This is the heart of the product: if logging is not effortless, nothing downstream works.

## User story
As a viewer, I want to add a title in a couple of keystrokes, so that I can log dozens of titles in one sitting and keep doing it.

## Requirements
- Type-ahead search over titles (movies and series); Enter adds the top result.
- Keyboard-first: add, move to next, undo, without touching the mouse.
- Bulk add: paste a list of titles (one per line) and resolve them in one pass, with a review step for ambiguous matches.
- Mark movie vs series; for a series, a status of watching / finished / dropped (see [watches-and-fuzzy-dates](watches-and-fuzzy-dates.md)).
- No star rating. Ranking is done by duels ([ranking-duels](ranking-duels.md)); after logging, the user may be offered to place the title, always skippable.
- Optional, fuzzy date for the watch, never required. A bulk add leaves watches undated.
- Rewatches: logging a title that already exists offers "watched again" rather than creating a copy.
- Reason prompts are paused ([guided-reason-prompts](guided-reason-prompts.md)); nothing here asks the user why.
- Instant feedback; adding must feel immediate (optimistic UI).

## Out of scope
- Importing from other services (possible later: Letterboxd, Netflix history).

## Technical notes
- Title metadata from several sources behind our own interface (see [data-sources.md](../data-sources.md)); keep title basics in Postgres.
- Each viewing is a `watch` row (user, title, optional date range); a title can have many. See [watches-and-fuzzy-dates](watches-and-fuzzy-dates.md).
- De-duplicate titles: adding an already-logged title should surface it and offer "watched again", not create a copy.

## Acceptance criteria
- [ ] A user can add 10 titles in under a minute using only the keyboard.
- [ ] Pasting a list of 20 titles resolves them with a single review screen.
- [ ] Duplicates are detected and offer "watched again".
- [ ] No step in the flow requires a date, rating or reason.

## Open questions
- Metadata source and its terms/rate limits.
