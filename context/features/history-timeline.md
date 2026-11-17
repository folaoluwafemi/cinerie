# History timeline

**Status:** idea
**Depends on:** [watches-and-fuzzy-dates](watches-and-fuzzy-dates.md), [ranking-duels](ranking-duels.md)

## Summary
Your watch history shown back to you as a timeline of your years. This is the reward a user gets in the first ten minutes, before any recommendation exists, and it is where the nostalgia lives.

## User story
As a viewer, I want to look back at what I watched and when, so that my log feels like a personal archive and I want to keep adding to it.

## Requirements
- A timeline of watches ordered by the midpoint of each date range; undated watches are listed separately, not hidden.
- Group by year and by season or month where the precision allows.
- Moments such as "what you were watching around this time in past years" and "the summer of 2019".
- Light stats drawn from the log: genre shape, movies vs series split, busiest periods, most-rewatched titles.
- Tapping a title opens it with all its watches.

## Out of scope
- Shareable "year in film" recap pages (later; see [ideas.md](../ideas.md)).
- Recommendations (see [taste-algorithm](taste-algorithm.md)).

## Technical notes
- All views are queries over `watch` rows and the ranking; no extra stored data.
- Precision-aware display: a year-level watch sits in a year band, not on a specific day.

## Acceptance criteria
- [ ] The timeline shows dated watches in the right order and lists undated ones apart.
- [ ] A fuzzy "sometime in 2019" watch appears under 2019, not on a made-up day.

## Open questions
- Which stats are worth building first.
