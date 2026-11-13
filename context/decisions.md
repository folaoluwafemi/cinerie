# Decisions

Newest first. One entry per decision: what, why.

## Monorepo: app, landing, api, branding, context as sibling folders
The repo root is not the React Native project. Root folders: `context/` (knowledge base), `branding/`, `app/` (Expo app, includes `app/design-system/`), `landing/` and `api/`, with pnpm workspaces. Brand-only components (beam, light pool, spill, tickets, wordmark animation) are built in `landing/`, so the app contains none of them (this replaces the earlier idea of `core/design/brand`). Folder renames: `brand/` → `branding/`, `design-system/` → `app/design-system/`. `api/` was added to the founder's list because the backend is in the plan.

## Source structure: app/src/{app, core, features, tools}, design system in core/design; skill keeps agents on it
Adapted from the founder's Flutter habit. Expo Router makes `app/src/app` routes-only, so `core/`, `features/` and `tools/` sit beside it rather than inside it. The design system lives at `app/src/core/design/` (colors, typography, spacing, motion, theme, icons, components, brand). A project skill, `.claude/skills/cinerie-design-system`, and a root `CLAUDE.md` make agents build UI from it and never from raw styles; the skill does not list components, the folder is the list. Brand-only pieces go in `core/design/brand`, imported only by the landing feature.

## No bottom sheet; inline reason prompt; neutral poster placeholders in the UI sheet
The founder disliked the bottom sheet, the empty state and the old posters in the component sheet. The reason prompt now expands inline under the title just added, so logging never leaves the list; no modal or sheet in the logging flow. Empty states are a round icon well, a title, one line and one action, in three states (first use, no results, goal met). The UI sheet uses neutral placeholder posters; real artwork appears only in the app itself.

## App UI colours: a pure, invertible grayscale
The founder wants the component library on plain black and white, not the brand's brown-black. The UI uses one neutral grayscale (13 steps, `#FFFFFF` to `#000000`, no colour cast); each role is a step and dark mode is the mirrored step (12 − n), so dark is the exact inverse of light. Orange stays as the single accent. Form-control edges use a mid-grey for 3:1 contrast. The brand's warm brown stays on the landing page and marketing only. See `app/design-system/`.

## App UI is quiet; the brand's fancy pieces are landing-page only
In-app colours stay to warm neutrals plus one orange (primary action or lit/"yours"). No glow, gradients or patterns in the app. Beam, light pool, spill, image grade, ticket and screen frames, and the wordmark animation are built in `landing/` (originally a separate `marketing/` area). A reusable component library carries all app styling; it is specified in `app/design-system/` and `context/features/ui-component-library.md`. Posters are shown true to colour in the app (open question).

## Icons: Phosphor only
Use `phosphor-react-native` (MIT, works on web and mobile through react-native-svg). Regular weight by default, Fill for lit/active/"yours". Chosen over Lucide because its Fill variant matches the lit-seat idea and its softer shapes suit the rounded type; both cover the cinema icons we need (ticket, film slate, popcorn, etc.). Rules are in `branding/visual-identity.md`. No second icon library.

## Arch window frame removed
The founder did not like the arch window frame. It is out of the motif system; the rest stays.

## Brand motifs: use the whole film-based system together
The founder likes all of the candidates and sees them working as one system, for the app and for social posts and materials. Adopted: the "lights down" image grade; ticket, screen, arch and spill frames; rows and seat numbers; end credits; soft curve; beam; light pool. The dot pattern and logo-literal motifs are gone. Sample images are public-domain film posters and stills from Wikimedia Commons in `branding/images/`. Board rebuilt from `branding/brand.json`.

## Motifs: no dot pattern, never the logo literally; need an image style and frame style
The founder rejected the dot-matrix motif and wants motifs only *inspired by* the logo (light, curves, the gap), never drawing the chair or circle-and-seat. This is an experience-based product, so images need a consistent treatment and frames. Candidates are in `branding/frames-and-motifs.html`: "lights down" image grade; ticket, screen, arch and spill frames; rows and seat numbers, beam, light pool and soft curve. Not yet picked. `brand.json` and `board.html` still contain the old dot and seat-row motifs and must be updated once the founder chooses.

## Fonts: Radio Canada Big, Funnel Sans, Fragment Mono; Bricolage Grotesque for the name only
Header Radio Canada Big, body Funnel Sans, mono Fragment Mono. Bricolage Grotesque (the earlier placeholder) is kept only for the wordmark. Full brand board generated with the `brand-identity` skill: `branding/brand.json` is the source, `branding/board.html` the board, `branding/kit/` the exports. Motifs: "Your seat", "The chair-i", dot mark. The skill's rotating "tile" motif was dropped because it turns chairs sideways.

## Chair shape locked: variant 7 (square shoulders)
Symbol uses chair 7 from `branding/chair-variations-2.html` (28 wide, thin same-width cushion, headrest crease, no profile/L, no armchair). The wordmark uses a slimmer version of the same chair (16 wide). Rules from the founder: the base is never wider than the chair and never thick. Header font is the next decision (`branding/fonts-shortlist.html`); Bricolage Grotesque was only a placeholder and is on the skill's overused list.

## Logo: pool-of-light symbol + chair-i wordmark, with a circle-to-dot animation
Symbol is R2 (a circle of light with a seat cut out). Wordmark is D1: the seat is the stem of the *i*, with an orange dot. Both *i*s can be seats (first dimmed, last lit: "your chair"). Intro animation: the circle shrinks into the dot of the last *i* while the seat becomes its stem. Prototype in `branding/brand-v3.html`. Palette: warm grey on brown-black with one orange accent (primary `#E2512C` dark, `#C2431F` light), see the same file. The default orange is a proposal; the page also offers `#D7352B` and `#EE6A2B`.

## Logo: cinema chair, rejected directions
Round 1 (`branding/logo-explorations.html`) rejected by the founder: A (armchair: generic, and no armchairs), B (grid of seats with one lit: surely exists already), C (arch: same reason), E (armchair line: similar to A). Kept: F (rows of seats, to be redone from the front, two seats, headrest crease) and D (chair as the i of the name: unique). Round 2 is `branding/logo-explorations-2.html`.

## pnpm and feature-based folders
Use pnpm as the package manager. Organise code by feature (e.g. `features/logging/`, `features/library/`), each holding its own screens, components, hooks and API calls, rather than by file type. Detailed technical setup comes later.

## Project skills live in `.claude/skills/`
`brand-identity` was cloned from `folaoluwafemi/almost-impossible-skills` (the repo's only skill). Use it for the brand work.

## Name origin
"cinerie" was chosen because it sounds cool and the domain is likely cheap, not for a French etymology. The brand story must not lean on the French meaning.

## React Native (Expo) for web and mobile
One codebase: ship on the web first via React Native Web, then mobile later. Expo Router for navigation. API stays separate on Railway. Web export is static, so it can sit on Railway or Cloudflare Pages. Cloudflare R2 confirmed for storage.

## TMDB as the primary metadata source
We want maximum information per title: images, videos, cast, and rich actor data. TMDB covers all of it in one API. Check commercial licensing before launch. See [data-sources.md](data-sources.md).

## Text only for reasons; no audio for now
Voice notes and transcription would add AI spend. Users can dictate into the text box with Wispr Flow or Granola. Revisit later. See [features/voice-notes.md](features/voice-notes.md).

## Host on Railway, with an exit to Oracle VM
Railway for API, web and Postgres (free month, fast setup). Cloudflare R2 for storage. Keep everything portable. See [architecture.md](architecture.md).

## Guided prompts over free-form notes
A targeted question yields more useful signal for the taste algorithm than an arbitrary note. See [features/guided-reason-prompts.md](features/guided-reason-prompts.md).
