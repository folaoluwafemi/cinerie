# Data sources

Goal: the richest possible information on every movie and series: images, videos, cast, and detailed info on the people.

## Primary: TMDB (The Movie Database)

One API covers nearly everything we want:

| Need | TMDB endpoint / field |
|---|---|
| Core info, genres, runtime, status, seasons | `/movie/{id}`, `/tv/{id}` |
| Posters, backdrops, logos, stills | `/images` (append_to_response) |
| Trailers, clips, teasers, featurettes | `/videos` (mostly YouTube keys) |
| Cast and crew | `/credits`, `/aggregate_credits` (TV) |
| Actor bio, birthday, birthplace, photos | `/person/{id}`, `/person/{id}/images` |
| Actor filmography | `/person/{id}/combined_credits` |
| Keywords and themes | `/keywords` |
| Where to stream, by country | `/watch/providers` (JustWatch data) |
| Similar and recommended titles | `/similar`, `/recommendations` |
| Collections, networks, production companies | included in details |

Use `append_to_response` to fetch details, credits, images and videos in one call.

**Terms to check before launch:** TMDB is free for non-commercial use; commercial use needs a license and attribution ("This product uses the TMDB API but is not endorsed or certified by TMDB"), plus its logo. Confirm which side Cinerie falls on.

## Supplements (add only if needed)

- **OMDb**: IMDb/Rotten Tomatoes/Metacritic ratings. Cheap, small free tier.
- **Wikipedia / Wikidata**: longer actor bios and trivia, openly licensed.
- **TheTVDB**: deeper episode-level data for series.
- **Trakt**: popularity and watch-history signals, and importing users' history.
- **YouTube Data API**: official route for clips (see [features/clip-discovery.md](features/clip-discovery.md)).

## Approach

- Store a normalised local copy of every title and person a user touches (Postgres); refresh periodically. Do not call TMDB on every page view.
- Store image paths and video keys, not files. Serve images via TMDB's CDN or mirror to Cloudflare R2 if terms allow.
- Keep the data layer behind our own interface so another source can be swapped in or merged.
