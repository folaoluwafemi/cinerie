# Send recommendations

**Status:** idea
**Depends on:** [genre-library](genre-library.md)

## Summary
Once a user has a list, they can send recommendations to other people.

## User story
As a viewer, I want to send a friend a recommendation (with a note), so that they get something personal rather than a generic suggestion.

## Requirements
- Pick one or more titles (or a whole list) and send to a person.
- Attach an optional free-text note written when sending. (Per-title reasons are paused, see [guided-reason-prompts](guided-reason-prompts.md).)
- Sending is part of the social phase; the product is personal first ([decisions.md](../decisions.md)).
- Recipient gets a shareable link that works without an account, and can add the title to their own log.
- Recipient can see what was recommended and by whom.

## Technical notes
- Needs auth and a notion of "people" (contacts or share links). A link-based MVP avoids needing a social graph.
- Public share page must not expose the sender's private data.

## Acceptance criteria
- [ ] Sender can create a recommendation and get a link.
- [ ] Recipient can open it and add titles to their log.

## Open questions
- Link-only MVP vs in-app friends.
- Delivery channel (copy link, email, share sheet).
