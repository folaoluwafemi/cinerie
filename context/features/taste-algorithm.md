# Taste algorithm

**Status:** idea
**Depends on:** [quick-logging](quick-logging.md), [genre-library](genre-library.md), [guided-reason-prompts](guided-reason-prompts.md)

## Summary
Learn what a user likes, and why, from everything they have logged and the reasons they gave. The result is a taste profile that powers recommendations and mood-based suggestions.

## Requirements
- Build a taste profile per user from: logged titles, genres, ratings, and reason text.
- Produce ranked recommendations for the user.
- Explainable: each recommendation can say which of the user's reasons or titles drove it.
- Improve as the log grows.

## Technical notes
- **No AI spend for now.** Start with non-LLM methods: genre/metadata weighting, collaborative filtering across users, keyword extraction from reason text. Revisit embeddings/LLMs later.
- Cold start: few logs means fall back to popular titles within the user's genres.
- Keep the profile recomputable from raw data (no irreversible state).

## Acceptance criteria
- [ ] Given a user's log, produces a ranked list excluding already-watched titles.
- [ ] Each recommendation includes a human-readable "because" explanation.

## Open questions
- How much log data is needed before output is good?
- Whether and when to introduce embeddings or an LLM.
