# Guided reason prompts

**Status:** deferred
**Depends on:** [quick-logging](quick-logging.md)

> **Paused (2026-11).** Asking why on every title is too much effort for users, and we have not decided what the answers would be used for. The taste signal now comes from [ranking duels](ranking-duels.md), genres, cast/directors and watch history. If this returns it should be a light, optional "add a note" on a title, not a prompt in the logging flow. Public comments on a title are a separate idea: [title-comments](title-comments.md). The spec below is kept for reference.

## Summary
When a user logs a title they can say why they liked it. Instead of an open note, we ask a specific question. A single title is liked for many reasons, and a targeted prompt extracts the reason that is most useful to the taste algorithm and to the user's own index.

## User story
As a viewer, I want a short question when I log something, so that capturing why I liked it takes seconds and is actually useful.

## Requirements
- After adding a title, show one prompt in a text box. Always skippable.
- Prompts chosen from a bank, varied by genre/type where sensible. Examples:
  - What was the one thing that stuck with you?
  - What mood were you in when it worked for you?
  - Which character or moment hooked you?
  - Who would you tell to watch this, and why?
  - What would you compare it to?
- Answers are stored with the prompt that produced them.
- Text only. Users may dictate via Wispr Flow / Granola into the box. No in-app audio ([voice-notes](voice-notes.md) is deferred).
- Batch-friendly: when logging many titles in a row, prompts must not slow the flow (inline, optional, answer later from the library).

## Technical notes
- Table: `reason` with user, title, prompt id, answer text, created-at.
- Prompt bank as data (seed file), editable without code changes.
- Answers feed [taste-algorithm](taste-algorithm.md).

## Acceptance criteria
- [ ] A prompt appears after adding a title and can be skipped in one keystroke.
- [ ] Answers are stored with the prompt and visible on the title in the library.

## Open questions
- Final prompt bank and how to rotate it.
