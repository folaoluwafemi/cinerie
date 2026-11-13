# UI component library

**Status:** ready (design done, build not started)
**Depends on:** technical setup (Expo, pnpm, feature-based folders), [app/design-system/](../../app/design-system/README.md)

## Summary
A reusable component library for the app (React Native + Expo, running on web and mobile) that holds all the styling. Screens are assembled from these components and never use raw colours, sizes or fonts. The design is already done: see `app/design-system/index.html` (visual spec) and `app/design-system/tokens.ts` (tokens).

## Principle
The app UI is quiet: black, white and grays, plus one orange. Orange means "act" or "lit". No glow, gradients or patterns in the app. The brand's fancy pieces (beam, light pool, spill, image grade, ticket and screen frames, wordmark animation) belong to the landing page and marketing, in `landing/`, never in the app.

## Requirements
- Colour: a neutral 13-step grayscale (`gray` in `tokens.ts`); backgrounds are plain white or black. Roles map to steps, and dark mode uses the mirrored step (12 − n). No tinted or brown neutrals in the app.
- Theme: light and dark from one token set, with a provider and a `useTheme()` hook. Follows the system setting, user-overridable.
- Primitives first: `Text`, `Pressable`, `Icon`, `Stack`. Every component is built from them and from tokens, never from raw values.
- Components (see the sheet for variants and states): Button (primary, secondary, ghost, danger; sm/md/lg; loading, disabled), IconButton, TextField (default, focus, error, disabled, with leading icon), TextArea with help text and counter (the reason field), Chip, Badge, SegmentedControl, Tabs, Switch, Checkbox, Poster (2:3, lit "yours" state, skeleton), PosterCard, TitleRow (default, added, optimistic), ShelfHeader (letter, genre, count), Stat and ProgressBar (daily goal), Card, Avatar, Toast, InlineReasonPrompt (expands under the added row), EmptyState (first use, no results, goal met), Skeleton.
- Accessibility: roles and labels on everything interactive, 44px minimum touch target, visible focus ring on web, contrast as listed in the design-system README.
- Motion: 120/180/280ms ease-out, press scale 0.98. Respect reduced motion.
- Icons: Phosphor (`phosphor-react-native`), Regular, Fill for lit/active. Import individually on web.
- A browsable catalogue of every component and state (Storybook for React Native Web, or a simple in-app gallery screen). Decide in technical setup.

## Out of scope
- Landing-page and marketing components (they live in `landing/`, separate task).
- Screens and features themselves.

## Technical notes
- Location (decided): `app/src/core/design/` with `colors/`, `typography/`, `spacing/`, `motion/`, `theme/`, `icons/`, `components/` (one kebab-case folder per component, root in `index.tsx`) and `branding/` for marketing-only pieces. See `context/architecture.md`. Agents are kept on it by the `cinerie-design-system` skill and `CLAUDE.md`.
- Fonts via `expo-font`: RadioCanadaBig 600, FunnelSans 400/600, FragmentMono 400.
- Start by porting `app/design-system/tokens.ts` unchanged.
- Build order: theme and primitives, Button, TextField/TextArea, Chip/Badge, Poster/PosterCard/TitleRow (the quick-log path), then the rest.

## Acceptance criteria
- [ ] No hard-coded colour, size or font outside `tokens.ts`.
- [ ] Every component renders correctly in light and dark on web and in the iOS simulator.
- [ ] The catalogue shows every variant and state from `app/design-system/index.html`.
- [ ] A quick-log screen can be built from library components only.

## Open questions
- Posters true to colour in the app, or the subtle grade?
- Storybook or an in-app gallery?
- Final check of success and danger contrast in light mode.
