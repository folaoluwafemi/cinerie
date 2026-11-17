# Genre library

**Status:** ready
**Depends on:** [quick-logging](quick-logging.md)

## Summary
Everything you have logged, structured by genre, plus a single flat list of all of it.

## User story
As a viewer, I want to browse what I've watched by genre and also see the whole list, so that I can understand my own habits and find things quickly.

## Requirements
- Master list of all logged titles, sortable and filterable.
- Genre view: titles grouped by genre. A title with several genres appears under each.
- Counts per genre.
- Filter by movie / series, rank, and when watched (fuzzy dates, see [watches-and-fuzzy-dates](watches-and-fuzzy-dates.md)).
- Rank is shown as a position from [ranking-duels](ranking-duels.md); there are no star ratings.

## Technical notes
- Genres come from the metadata source; store as a many-to-many relation.
- This view also feeds the taste algorithm, so keep genre data normalised.

## Acceptance criteria
- [ ] Master list shows every logged title.
- [ ] Genre view groups correctly, with multi-genre titles under each genre.

## Open questions
- Should users be able to define custom genres or tags?
