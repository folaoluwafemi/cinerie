# Cinerie

A recommendation platform built on top of the easiest possible way to log everything you've watched.

Most people have watched hundreds of movies and series and remember a fraction of them. Cinerie makes logging so low-friction that you actually keep doing it, and then uses that log (plus how you rank it and when you watched it) to learn your taste and recommend to you and your friends.

## Core idea

1. **Log fast.** Add dozens of titles in a sitting, organised by genre. A title can be watched many times, and each watch can carry a fuzzy date ("September", "sometime in 2019").
2. **Rank by duels.** The app shows two titles you've logged and you tap the one you like more. Each comparison makes you remember both, which is what makes it compelling. The result is one personal ranking across movies and series, which you can filter to just movies or just series.
3. **Look back.** Your history becomes a timeline of your years, a reward in itself before any recommendation exists.
4. **Learn taste, then recommend.** An algorithm builds a profile from your ranking, genres, cast and directors and watch history. Send lists to people, and get suggestions based on your taste or your current mood.

Personal first, social later.

## Features

### Logging
- **Very easy logging** of every movie and series you've watched. Speed is the main product requirement.
- **Genre-structured library**: your watched list is organised by genre, with one master list of everything.
- **Rewatches and fuzzy dates**: a title has many watches, each with an optional date stored as a range. See [watches-and-fuzzy-dates](context/features/watches-and-fuzzy-dates.md).
- **Daily logging goal**: set how many titles you want to add per day (e.g. 10 or 20) and the timer/frequency for it.
- **Reminders** to keep the habit going.
- Simple, web-first UI.

### Ranking, history and taste
- **Ranking duels** instead of star ratings: pick the one you like more, and the ranking builds itself. One global ranking, filterable by movies or series. See [ranking-duels](context/features/ranking-duels.md).
- **History timeline**: your watches shown as a timeline of your years. See [history-timeline](context/features/history-timeline.md).
- **Taste algorithm** that learns from your ranking, genres, cast and directors and watch history, producing an identity of what you watch.
- **Paused:** guided reason prompts and per-title reasons. See [guided-reason-prompts](context/features/guided-reason-prompts.md).

### Recommendations
- **Send recommendations** to other people from your lists.
- **Personalised suggestions** from your taste profile.
- **Mood/interest-based generation**: ask for something based on how you feel right now.
- **Title comments**: a public thread on each title (social phase). See [title-comments](context/features/title-comments.md).

### Later
- **Clip discovery**: short clips pulled from public video platforms (YouTube, TikTok, Instagram) to show what a title feels like and to attract users.
- **Importing history** from other services (deprioritised).
- **Reasons and voice notes**, if reasons return (paused).

Each feature has its own spec in [`context/features/`](context/features/).

## Planned stack and hosting

| Piece | Where |
|---|---|
| App | React Native (Expo), pnpm, feature-based folders: web first, mobile later, one codebase |
| Title data | TMDB for now, behind a swappable provider layer; see `context/data-sources.md` |
| API server | Oracle VM, behind a Cloudflare Tunnel |
| Web build | Cloudflare Pages |
| Database | Postgres on the same VM |
| File/object storage | Cloudflare R2 |
| Later | Move everything to an Oracle VM once stable |

Deploy steps are in `context/architecture.md`. Local development runs the API and Postgres on the laptop.

See [`context/architecture.md`](context/architecture.md).

## Repository layout

A monorepo, one folder per part:

| Folder | What |
|---|---|
| `context/` | Knowledge base: ideas, to-dos, decisions, architecture, feature specs |
| `branding/` | Brand story, identity, board, kit, motifs, sample images |
| `app/` | React Native (Expo) app, with its UI design system in `app/design-system/` |
| `landing/` | Landing page |
| `api/` | Backend API |

## Run it locally

```bash
pnpm install
pnpm db start                 # local Postgres in api/.data (port 5433)
cp api/.env.development.example api/.env.development  # set TMDB_API_READ_ACCESS_TOKEN, or TITLE_PROVIDER=mock
pnpm --filter @cinerie/api migrate
# accounts: unpack the macOS build of github.com/supabase/auth v2.199.0 into api/.data/gotrue/bin
pnpm auth setup               # once
pnpm auth start               # GoTrue on :9999 (keep running)
pnpm api                      # API on :8787
pnpm app                      # web app on :8081
```

## Project knowledge base

The [`context/`](context) folder is the project's working memory: ideas, to-dos and one markdown file per feature. Anyone (human or agent) can pick up a feature file and work on it. Start at [`context/README.md`](context/README.md).

## Status

Pre-build. Planning and specs only.
