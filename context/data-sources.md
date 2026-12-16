# Data sources

Goal: rich information on every movie and series (posters, trailers, cast, people).

**Now:** TMDB is the only provider. **Requirement:** title data sits behind a swappable provider layer, so any source can be replaced or combined at any time.

## TMDB: conditions we are accepting for now

[API terms](https://www.themoviedb.org/api-terms-of-use), read 2026-12:

- No use in connection with AI or ML applications.
- Commercial use needs a written agreement.
- Cache nothing for longer than 6 months.
- Show the TMDB logo and the required notice.
- TMDB can end access at any time, and all its content must then be purged.

This fits a private, non-commercial version with no AI. **Before adding an AI feature, charging money or launching publicly**, get TMDB's written permission or swap the provider.

## Provider layer (in `api/`)

- One interface that every provider implements: search, popular titles, title details, cast, videos, images.
- The app talks only to our API and never sees provider shapes, IDs or keys.
- Every title and person has **our own ID**, with provider IDs (TMDB, IMDb, TheTVDB, Wikidata, TVmaze) in a mapping table. User data (watches, duels) points only at our IDs, so it survives a swap.
- Provider content is cached separately from user data, tagged with its source and fetch date, so it can be expired or purged per provider.
- Several providers can be active: a configured priority per field, later ones filling gaps.
- Which providers are active is configuration, not code.

## Cache and refresh

- Cache only titles and people that users have actually opened or logged. Never copy the whole catalogue.
- A **weekly batch job** keeps the cache current. It asks TMDB's change lists (`/movie/changes`, `/tv/changes`, `/person/changes`; at most 14 days per query) which IDs changed since the last successful run, and refetches only those that are in our cache.
- Series still in production are refetched every run, changed or not, so renewals and new episodes appear.
- Anything not refreshed for 5 months is refetched or deleted, keeping us inside the 6-month cap.
- The job spreads its requests out, respects rate limits and can resume after a failure.
- The schedule is configuration, so it can run daily if a week is too stale.
- Expiry and purge touch only cached provider content, never user data.

## Alternatives, if we swap (checked 2026-12)

| Source | Used for | Terms, as far as checked |
|---|---|---|
| TheTVDB | Movies, series, cast | Attribution required. Licence does **not** cover images or trailers ([terms](https://thetvdb.com/tos)). Pricing unconfirmed. |
| Wikidata | ID mapping, facts, cast | CC0. No posters. |
| TVmaze | Series only | Reported CC BY-SA. Image rights unclear. |
| YouTube | Trailer embeds | API terms still to check. |
| OMDb | Basic data | Non-commercial only. |

## Posters

No free source found that licenses the studios' artwork to us. TMDB serves posters and is used for them in the private version; rights need sorting out before a public or paid launch.
