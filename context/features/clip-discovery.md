# Clip discovery

**Status:** deferred (add after core logging works)
**Depends on:** [quick-logging](quick-logging.md)

## Summary
Show short clips of movies and series sourced from public video platforms (YouTube, TikTok, Instagram), so users can feel what a title is like and so the product has something that draws new users in.

## Why it matters to the brand
Clips serve **nostalgia without the rewatch**: feeling a film or series again without watching the whole thing. This is one of the main ways Cinerie delivers catharsis, so it is more central than "just a growth feature". See [../../branding/README.md](../../branding/README.md).

## Requirements
- Attach clips to a title page.
- Source from multiple platforms, starting with YouTube.
- Show clips by embedding the platform's own player, with attribution to the creator.

## Technical notes
- **Legal/ToS risk.** Scraping and re-hosting clips from YouTube, TikTok and Instagram generally violates their terms and creators' copyright. Prefer official APIs (YouTube Data API) and official embeds over downloading and re-hosting. Check terms before building any scraper.
- Store only references (URL, platform, creator, title link), not video files, unless licensed. R2 is available if files are ever stored.
- Curation or a report/takedown path is needed.

## Acceptance criteria
- [ ] A title page shows at least one embedded clip with attribution.

## Open questions
- Which API/embed route per platform.
- Manual curation vs automated discovery.
