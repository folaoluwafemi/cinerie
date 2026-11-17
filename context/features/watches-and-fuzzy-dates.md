# Watches and fuzzy dates

**Status:** ready
**Depends on:** [quick-logging](quick-logging.md)

## Summary
A title can be watched many times, and nobody remembers exact dates. Each viewing is its own record with an optional, deliberately fuzzy date, stored as a date range. The history becomes a timeline that gives users nostalgia, and the dates give the taste profile a sense of time.

## User story
As a viewer, I want to log that I watched something (once or several times) and say roughly when, so that my history is complete without me having to remember exact days.

## Requirements
- **A title has many watches.** The default is one. A "watched it again" action adds another. Each watch has its own optional date.
- **Quick rewatch counts.** The user can say "about N times" without dating each one; the extra watches are recorded as undated.
- **Optional, fuzzy date on every watch.** Accepted input: an exact day, a month ("September"), a year ("sometime in 2019"), or a relative phrase ("about 3 years ago", "last summer"). Never required.
- **Stored as a range.** Every dated watch stores a start and an end date, even when exact (an exact day has start = end). Examples:
  - "March 3, 2024": 2024-03-03 to 2024-03-03.
  - "September": 1 to 30 September.
  - "sometime in 2019": 1 Jan to 31 Dec 2019.
  - "about 3 years ago": the whole calendar year three years before the day it was logged.
- **Month with no year** means the most recent such month that has already passed. The user can correct it in one tap.
- **Display the user's own wording.** Store a precision label (`day`, `month`, `year`) and show "September 2023", never "1 Sep to 30 Sep".
- **Series.** A series is one title. Its watch can span a long period (weeks, months, a year), so its range may be wide. A start and an optional finish can be recorded; episode-by-episode tracking is optional.
- **Series status.** A series can be `watching`, `finished` or `dropped`. Dropped series are kept in the library but are not offered in duels by default (see [ranking-duels](ranking-duels.md)).
- **Two ways to log.**
  - Backfill: catching up on history. No date is required, and a bulk add leaves watches undated rather than stamping them all with today's date.
  - Now watching: start when you start, tick episodes as you go, finish. Gives the best dates but is optional and never blocks backfill.
- Logging a title must stay fast; every field here is something the user can skip.

## Out of scope
- "As a kid" or other life-stage phrases (needs the user's age; may follow later).
- Importing history from other services (deprioritised).
- Per-episode date tracking beyond the optional now-watching ticks.

## Technical notes
- Table `watch`: id, user, title, `from_date` (nullable), `to_date` (nullable), `precision` (`day` | `month` | `year`, nullable when undated), `status` for series (`watching` | `finished` | `dropped`), created-at. Undated watch = null range.
- Resolve relative phrases to absolute dates at log time and store the absolute range; never store "3 years ago".
- **Computation rules:**
  - Sorting and timelines use the midpoint of the range.
  - A period query ("what did I watch in 2021") counts a watch in every period its range overlaps, weighted by how narrow the range is (a one-day date counts more than a whole-year guess).
  - Undated watches count toward totals but not toward time-based views.
- The same title may have many `watch` rows; the library and ranking show one entry per title.
- A bulk add must not set `from_date` / `to_date` to the day of import.

## Acceptance criteria
- [ ] A title can have several watches, each with its own date or none.
- [ ] "September", "2019" and "3 years ago" are stored as the right ranges and displayed in the user's wording.
- [ ] A month entered without a year resolves to the most recent past one and can be corrected in one tap.
- [ ] A bulk add of 20 titles creates undated watches, not 20 watches dated today.
- [ ] A series can be marked watching, finished or dropped, and dropped series are excluded from duels.

## Open questions
- None blocking. Whether life-stage phrases ("as a kid") are worth adding later depends on whether users ask for them.
