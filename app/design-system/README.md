# Cinerie UI design system

The visual spec for the app's component library. Open [`index.html`](index.html) for every token and component in dark and light. [`tokens.ts`](tokens.ts) is the code version of the tokens and the thing components must import.

## Principle: quiet UI, brand on the landing page

The app is a daily tool, so it stays calm: a plain grayscale, clear type, one orange. The brand's fancier pieces are separate and optional.

| App UI (this system) | Landing page and marketing (`branding/`) |
|---|---|
| Pure grayscale, black and white, light and dark | Beam, light pool, spill |
| Orange = the primary action or the lit state ("yours") | Image grade ("lights down") |
| Borders, no glow or gradient | Ticket and screen frames, end-credits layout |
| Posters shown true to colour | Wordmark animation, chair-i |
| Phosphor icons, Regular, Fill for lit | Brand motifs in `branding/brand.json` |

Fancy components are built in `landing/`, never in the app.

## What is decided

- **Grayscale:** one neutral scale, 13 steps from `#FFFFFF` to `#000000`, no colour cast. Backgrounds are plain white (light) and plain black (dark). Every neutral role is a step in the scale, and dark mode is the same role at the mirrored step (12 − n), so dark is the exact inverse of light. Form-control edges use a mid-grey (`outline`, step 6) so they meet 3:1 contrast in both themes. Defined in `tokens.ts` (`gray`) and shown in `index.html`.
- **Brand brown is not used in the UI.** The warm brown-black belongs to the brand (landing page and marketing), not to the app.
- Tokens: colours (dark and light), spacing 4px scale, radius 8/12/16/24, type scale, control heights 36/44/52, motion 120/180/280ms.
- Fonts: Radio Canada Big (headings), Funnel Sans (body), Fragment Mono (numbers and small labels). Bricolage Grotesque is for the logo name only and is not used in the UI.
- Icons: Phosphor only (see `branding/visual-identity.md`).
- Components specified: Button, IconButton, TextField, TextArea (reason), Chip, Badge, SegmentedControl, Tabs, Switch, Checkbox, Poster, PosterCard, TitleRow, ShelfHeader, DailyGoal (Stat + ProgressBar), Card, Avatar, Toast, InlineReasonPrompt, EmptyState (first use, no results, goal met), Skeleton.

## Contrast (checked)

Dark (on black): text 19.4, muted 8.0, orange-as-text 6.8, success 8.1, danger 8.3, on-primary/primary 5.0. Light (on white): text 19.4, muted 6.7, orange-as-text 6.1, success 5.8, danger 6.0, on-primary/primary 5.1. Control outline 4.3 to 4.9 in both. Disabled is exempt.

## Open questions

- Posters true to colour in the app, or the subtle grade? Currently: true to colour.
- Danger red sits close to the orange; always pair danger with an icon and text.
- Haptics list for mobile (add, undo, goal met).
- No bottom sheet for now: the reason prompt is inline. Add a menu or dialog component only when a real need appears (destructive confirms, pickers).

This folder lives in `app/`. In code it becomes `app/src/core/design/` (see `context/architecture.md`); `tokens.ts` here is ported there unchanged. Agents are pointed at it by the `cinerie-design-system` skill.

The build plan is in [`../../context/features/ui-component-library.md`](../../context/features/ui-component-library.md).
