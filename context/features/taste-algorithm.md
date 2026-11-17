# Taste algorithm

**Status:** idea
**Depends on:** [quick-logging](quick-logging.md), [genre-library](genre-library.md), [ranking-duels](ranking-duels.md), [watches-and-fuzzy-dates](watches-and-fuzzy-dates.md)

## Summary
Learn what a user likes from everything they have logged, how they rank it, and when they watched it. The result is a taste profile that powers recommendations and mood-based suggestions. (Written reasons are paused; see [guided-reason-prompts](guided-reason-prompts.md).)

## Requirements
- Build a taste profile per user from: logged titles, the user's global ranking, genres, cast and directors (from the metadata source), rewatch counts, and watch dates.
- Rank position is the main preference signal (there are no star ratings). Rewatches are a positive signal.
- Produce ranked recommendations for the user.
- Explainable: each recommendation can say which of the user's titles drove it.
- Improve as the log grows.

## Technical notes
- **No AI spend for now.** Start with non-LLM methods: genre/cast/director weighting by rank, and collaborative filtering across users. Revisit embeddings/LLMs later.
- Cold start: few logs means fall back to popular titles within the user's genres.
- Keep the profile recomputable from raw data (no irreversible state).

## Acceptance criteria
- [ ] Given a user's log, produces a ranked list excluding already-watched titles.
- [ ] Each recommendation includes a human-readable "because" explanation.

## Open questions
- How much log data is needed before output is good?
- Whether and when to introduce embeddings or an LLM.
