# Title comments

**Status:** idea
**Depends on:** [quick-logging](quick-logging.md)
**Phase:** social (after the personal product works)

## Summary
A public comment thread on each movie or series, so people can talk about a title. It is a social feature, separate from the paused per-log reasons ([guided-reason-prompts](guided-reason-prompts.md)).

## User story
As a viewer, I want to read and leave comments on a title, so that I can see what others thought and share my own take.

## Requirements
- A comment thread on every title page, readable by signed-in users.
- Post, edit and delete your own comments.
- Report a comment.
- Not part of logging or duels; it never blocks or interrupts them.

## Out of scope
- Anything inside the logging flow.
- Using comment text for the taste algorithm (not now).

## Technical notes
- Table `comment`: id, user, title, body, created-at, edited-at, status.
- Needs public user profiles/handles, moderation tooling and rate limits before launch.

## Acceptance criteria
- [ ] A user can post a comment on a title and others can read it.
- [ ] A user can edit, delete and report comments.

## Open questions
- Assumed to be a public thread per title page, not tied to a user's own log entry or lists. Confirm before building.
- Moderation approach and spam handling.
