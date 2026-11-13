# Daily goals and reminders

**Status:** ready
**Depends on:** [quick-logging](quick-logging.md)

## Summary
There are far too many titles to log in one go, so the user sets a daily target (e.g. 10 or 20 titles) and a schedule, and gets reminded to keep to it.

## User story
As a viewer with a long watch history, I want to log a manageable number each day and be nudged, so that I build a complete log over time.

## Requirements
- Configurable daily target (number of titles).
- Configurable frequency/timer: which days, and what time the reminder fires.
- Progress indicator for today (e.g. 6 / 10) and a streak.
- Reminders sent at the chosen time. Start with email or web push; keep the channel pluggable.
- Reminder is skipped if the day's goal is already met.

## Out of scope
- Native mobile push.

## Technical notes
- Store goal, schedule and timezone per user.
- A scheduled job (cron on Railway) checks who is due and sends reminders.
- Count today's logged titles in the user's timezone.

## Acceptance criteria
- [ ] User can set target, days and time.
- [ ] Reminder arrives at the set time, and not when the goal is met.
- [ ] Progress and streak display correctly.

## Open questions
- Reminder channel for MVP: email vs web push.
