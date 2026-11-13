# Visual identity

**Status:** decided (v1.0). The source of truth is [`brand.json`](brand.json); the board is [`board.html`](board.html); exports are in [`kit/`](kit/).

## Mark
A circle of light with one seat cut out of it: yours. Chair "7": headrest crease, thin cushion, exactly as wide as its back. No armchairs, no side views, never a base wider than the chair.
The same chair, slimmer (16 wide instead of 28), is the **i** in the name, with the circle as its dot. In the wordmark the first i is dimmed and the last is lit.

## Intro animation
The circle shrinks into the dot of the last i while the seat becomes its stem; the other letters fade in, then "Your cinema, kept." Prototype: `explorations/brand-v3.html` (uses the earlier, taller chair; to be updated to chair 7).

## Colour
Warm grey on brown-black, one orange that leads. Dark is the default.

| Role | Dark | Light |
|---|---|---|
| Paper | `#120C0A` | `#F2EDE7` |
| Surface | `#1A1210` | `#F8F5F1` |
| Ink | `#ECE4DD` | `#1B110E` |
| Graphite | `#A0948B` | `#6B5F58` |
| Primary (projector orange) | `#E2512C` | `#C2431F` |
| Accent (velvet) | `#B9544B` | `#8E2A25` |

Orange is used for the circle, buttons and the one thing to do, about 5% of a screen.

## Type
- **Header:** Radio Canada Big, 600.
- **Body:** Funnel Sans.
- **Mono:** Fragment Mono, for counters, streaks and status.
- **Name only:** Bricolage Grotesque 600, lowercase. Never used in the interface.
(Bricolage is on the brand-identity skill's "overused" list; kept for the name by the founder's choice.)

## Image style and motifs
One system, used together. Nothing copies the logo (no chairs, no circle-and-seat, no dot patterns). Built for the app and for social posts, ads and other materials. Live examples are on the board, using public-domain film images from `images/` (see `images/CREDITS.md`).

- **Lights down (image grade):** every image warmer and quieter, edges into the dark, faint orange spill.
- **Frames:** ticket (logged titles), screen 2.39:1 (clips), spill (hero moments), and the plain rounded poster card with a seat number (rows).
- **Structures:** rows and seat numbers (library), end credits (details and reasons), soft curve (dividers).
- **Light:** beam (hero and backgrounds), light pool (the one featured item).
- Orange gets large only in the beam and the light pool; everywhere else it is the one action.

## Iconography
One library, no mixing: **Phosphor** (`phosphor-react-native`, MIT).
- **Weights:** Regular by default. Fill for anything lit, active or "yours" (the lit-seat idea). Bold only in small sizes if regular is too faint. No duotone, no thin or light.
- **Size and colour:** 24 by default, 20 in dense lists. Graphite by default, ink on hover or press, orange only for the lit or primary state.
- **Cinema set to start with:** Ticket, FilmSlate, FilmStrip, FilmReel, Popcorn, Television, Video, Play, Bookmark, Heart, Share, Bell, Calendar, Clock, Flame, Users.
- **Gaps:** if Phosphor lacks an icon, draw it in the same style (regular weight, same stroke) rather than adding a second library. Search is `MagnifyingGlass`, mic is `Microphone`.
- On web, import icons individually so unused ones are tree-shaken.

## Not done yet
- Chair-i wordmark exported as SVG (needs the font converted to outlines).
- Intro animation updated to chair 7 and exported for the app.
- Light-theme board review.
- Chair-i wordmark is no longer shown on the board (it is a logo variant, not a motif); add it to the logo section.
- Beam in wide layouts is a hard-edged band; soften it.
