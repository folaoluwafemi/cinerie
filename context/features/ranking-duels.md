# Ranking duels

**Status:** ready
**Depends on:** [quick-logging](quick-logging.md)

## Summary
Users rank what they've watched by picking, head to head, which of two titles they like more. This replaces star ratings. The comparison makes the user remember both titles, which is what makes it compelling, and the result is one personal ranking that feeds the taste profile.

## User story
As a viewer, I want to be shown two things I've watched and tap the one I like more, so that my ranking builds itself, feels like a game, and shows me what I really love.

## Requirements
- **Duel screen.** One decision per screen: "Which do you like more?" with two large posters and the title under each. Tap one to choose; the next pair follows immediately. No text entry.
- **Only logged titles.** A duel never includes a title the user hasn't logged.
- **One global ranking** across movies and series together. Not per genre, not per type. It is the user's own taste order.
- **Filtered views.** The same ranking can be filtered to "Movies" or "Series". A filtered list is the global list with the other type hidden, keeping relative order. A movie ranked #10 overall can be #1 among movies. There is never a separate stored ranking per type.
- **Placing a new title.** When a title is first logged the user is offered to place it: it is compared against already-ranked titles, binary-search style, until it has a position (about log2(n) comparisons, roughly 7 for a 100-title list). Placing is always skippable and can be done later.
- **Endless mode.** Duels can also be played as a game at any time to sharpen the ranking. A counter shows how many comparisons were made. "Later" exits at any point without penalty.
- **Pair choice.** Pairs are picked from titles whose overall ranks are close, because those comparisons carry the most information. Occasionally mix in a far-apart pair as a check on drift.
- **Escape hatch.** A small "can't choose" action (haven't seen enough, or equal) skips the pair and does not change the ranking.
- **Visible result.** The ranked list is a screen of its own and is part of the reward. Rank is shown as a position, not a score.
- A title appears once in the ranking no matter how many times it was watched (see [watches-and-fuzzy-dates](watches-and-fuzzy-dates.md)).
- Movie vs series comparisons are allowed and uncorrected (a 2-hour film against a 60-hour show). Series tending to win is expected and fine.
- **Dropped series** (abandoned part way) are not offered in duels by default.

## Out of scope
- Star ratings or any numeric score input.
- Written reasons for a pick (paused, see [guided-reason-prompts](guided-reason-prompts.md)).
- Sharing the ranking with others (belongs to the social phase, see [send-recommendations](send-recommendations.md)).
- Per-genre rankings.

## Technical notes
- Store every outcome in a `duel` table (user, winner title, loser title, kind: `pick` | `skip`, created-at). This is the source of truth; the ranking must be recomputable from it.
- Keep a derived ordering per user (a position or Elo-style score per title) updated on each duel. Binary insertion sets the starting position for a new title; later duels adjust it.
- Filtered views are a query over the single ordering (filter by title type, then re-number), never separate data.
- Pair selection needs the current ordering; fetch a small batch of candidate pairs at a time so the next duel is instant.
- Posters come from the metadata source ([data-sources.md](../data-sources.md)).

## Acceptance criteria
- [ ] A duel shows two logged titles and a tap records a pick and shows the next pair with no loading gap.
- [ ] Logging a new title and choosing to place it ends with the title at a stable position after about log2(n) picks.
- [ ] The ranking lists movies and series together, and the Movies / Series filters preserve relative order.
- [ ] "Can't choose" and "Later" leave the ranking unchanged.
- [ ] Rebuilding the ranking from the duel log reproduces the same order.

## Open questions
- Exact scoring method after the initial insertion (Elo-style vs repeated insertion), to be chosen when implementing.
- Minimum number of logged titles before duels are offered.
