# Mood-based suggestions

**Status:** idea
**Depends on:** [taste-algorithm](taste-algorithm.md)

## Summary
Generate movie and series suggestions from the user's current mood or interest, filtered through their taste profile.

## User story
As a viewer, I want to say how I'm feeling or what I'm into right now and get picks that fit me, so that I spend less time scrolling.

## Requirements
- Choose a mood/interest from a set of options (and optionally free text).
- Return a short ranked list personalised by the taste profile, excluding watched titles.
- Reuse the user's past reasons: titles that worked for them in a similar mood rank higher.

## Technical notes
- No LLM at first: map moods to genre/tag weights and combine with the taste profile.
- Free-text mood needs keyword matching until an LLM is acceptable.

## Acceptance criteria
- [ ] Selecting a mood returns a personalised list in under a couple of seconds.

## Open questions
- The initial set of moods.
