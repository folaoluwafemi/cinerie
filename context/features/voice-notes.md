# Voice notes

**Status:** deferred
**Depends on:** [guided-reason-prompts](guided-reason-prompts.md) (itself paused)

> Doubly deferred: the reason prompts this builds on are paused. See [decisions.md](../decisions.md).

## Summary
Let users answer a reason prompt by recording audio, so giving context is even faster.

## Why deferred
Transcription costs money (AI spend), which we are avoiding for now. In the meantime users can dictate into the text box with Wispr Flow or Granola, so the text-only flow already gets most of the benefit.

## Requirements (when revived)
- Record in browser, upload to Cloudflare R2.
- Transcribe to text and store both audio and transcript against the reason.
- Transcript feeds the taste algorithm like typed text.

## Open questions
- Transcription provider and cost ceiling.
- Whether to keep the audio after transcription.
