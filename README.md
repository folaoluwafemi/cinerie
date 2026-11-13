# Cinerie

A recommendation platform built on top of the easiest possible way to log everything you've watched.

Most people have watched hundreds of movies and series and remember a fraction of them. Cinerie makes logging so low-friction that you actually keep doing it, and then uses that log (plus *why* you liked things) to learn your taste and recommend to you and your friends.

## Core idea

1. **Log fast.** Add dozens of titles in a sitting, organised by genre.
2. **Say why.** A short, guided prompt per title captures the reason behind a rating, which is the signal that makes recommendations good.
3. **Learn taste.** An algorithm builds a profile of what you like and why.
4. **Recommend.** Send lists to people, and get suggestions based on your taste or your current mood.

## Features

### Logging
- **Very easy logging** of every movie and series you've watched. Speed is the main product requirement.
- **Genre-structured library**: your watched list is organised by genre, with one master list of everything.
- **Daily logging goal**: set how many titles you want to add per day (e.g. 10 or 20) and the timer/frequency for it.
- **Reminders** to keep the habit going.
- Simple, web-first UI.

### Reasons and taste
- **Guided prompts instead of free-form notes.** Rather than "write a note", each title asks a targeted question (e.g. what hooked you, what stuck with you) so the context is useful to the algorithm.
- **Text only for now.** No in-app audio or transcription (avoids AI spend). Users can dictate into the text box with tools like Wispr Flow or Granola. Voice notes are a later feature.
- **Taste algorithm** that learns from your whole log and the reasons attached to it, producing an identity of what you watch and why.

### Recommendations
- **Send recommendations** to other people from your lists.
- **Personalised suggestions** from your taste profile.
- **Mood/interest-based generation**: ask for something based on how you feel right now.

### Later
- **Clip discovery**: short clips pulled from public video platforms (YouTube, TikTok, Instagram) to show what a title feels like and to attract users.
- **Voice notes** for reasons, once AI spend is acceptable.

Each feature has its own spec in [`context/features/`](context/features/).

## Planned stack and hosting

| Piece | Where |
|---|---|
| App | React Native (Expo), pnpm, feature-based folders: web first, mobile later, one codebase |
| Title data | TMDB (images, videos, cast, actor details); see `context/data-sources.md` |
| API server | Railway |
| Web build | Railway (static export could move to Cloudflare Pages) |
| Database | Postgres on Railway |
| File/object storage | Cloudflare R2 |
| Later | Move everything to an Oracle VM once stable |

Railway is the choice because it is quick to set up and keeps migration to the Oracle VM straightforward (keep services containerised and config in env vars). Local development runs the backend and Postgres on the laptop.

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

## Project knowledge base

The [`context/`](context) folder is the project's working memory: ideas, to-dos and one markdown file per feature. Anyone (human or agent) can pick up a feature file and work on it. Start at [`context/README.md`](context/README.md).

## Status

Pre-build. Planning and specs only.
