---
name: cinerie-design-system
description: Use whenever you build or change any UI in the Cinerie app: screens, components, styling, colours, fonts, spacing, icons, forms, buttons, lists, empty states, theming or dark mode. Makes sure everything is built from the Cinerie design system in app/src/core/design (tokens and reusable components) and never from raw styles. Also use when asked to add a new component or restyle an existing one.
---

# Cinerie design system

The rule: **UI is assembled from the design system, never styled from scratch.** If a screen or feature needs a button, input, card, list row, chip, empty state and so on, it uses the component from `app/src/core/design/components`. It never hand-rolls one with raw `View`/`Text` and literal styles.

This skill does not list the components. Look at the folder and the visual sheet instead, so the skill never goes stale.

## Before writing any UI

1. **List** `app/src/core/design/components/` and look for an existing component. Open `app/design-system/index.html` for how each should look and behave (variants and states).
2. **Use it** if it exists. If it almost fits, extend it with a prop or variant instead of building a lookalike next to it.
3. **Only if nothing fits**, add a new component to the design system (see "Adding a component"), then use it. Do not create one-off UI inside a feature.

## Where things live

The repo is a monorepo. This skill is about the React Native project in `app/` (not `landing/`, `api/`, `branding/` or `context/`). Paths below are inside `app/`.

```
app/
├── design-system/           visual spec (index.html) and tokens.ts
└── src/
    ├── app/                 Expo Router routes ONLY. Thin: read params, render a feature screen.
    ├── core/                App-wide foundations. Knows nothing about features.
    │   ├── design/
    │   │   ├── colors/      gray scale + light/dark role mapping
    │   │   ├── typography/  fonts + type scale
    │   │   ├── spacing/     spacing, radius, control sizes
    │   │   ├── motion/      durations, easing, press scale
    │   │   ├── theme/       ThemeProvider, useTheme
    │   │   ├── icons/       Icon wrapper over Phosphor
    │   │   └── components/  the reusable UI (primitives/, button/, text-field/, ...)
    │   └── api/  config/  storage/
    ├── features/<name>/     screens/, components/, hooks/, api/, index.ts (one folder per feature)
    └── tools/               pure helpers and generic hooks. No UI, no feature imports.
```

Until the app is scaffolded, tokens are in `app/design-system/tokens.ts` and are ported unchanged to `app/src/core/design/`.

Imports use the `@/` alias (`@/core/design/components`). Direction of dependencies: `app` → `features` → `core` and `tools`. `core` never imports from `features`. `features` do not import another feature's internals, only its `index.ts`. `tools` imports nothing from the app.

## Always

- Take colours from the theme (`useTheme()`), by role (`bg`, `surface`, `text`, `textMuted`, `border`, `outline`, `primary`...). Light and dark come for free.
- Use the typography variants and the `Text` primitive. Fonts: Radio Canada Big (headings), Funnel Sans (body), Fragment Mono (numbers, counters, small labels).
- Use the spacing scale (4, 8, 12, 16, 20, 24, 32, 48, 64), radius tokens (8, 12, 16, 24) and control heights (36, 44, 52).
- Use Phosphor icons through `core/design/icons`. Regular weight by default, Fill for lit, active or "yours".
- Make every touch target at least 44px, give interactive elements an accessibility role and label, and respect reduced motion.
- Build new components from the primitives and tokens, with one folder per component and a named export.

## Never

- No hex or rgb values, no `fontFamily`/`fontSize`/`fontWeight` literals, no magic numbers for spacing, radius or size outside `core/design`.
- No second icon library, no emoji as icons, no custom SVG icons unless Phosphor lacks it (then match Phosphor's Regular style).
- No gradients, glow, shadows (except toasts), patterns or decorative colour in the app. Orange means "act" or "lit", and only that. The app is black, white and grays plus one orange.
- No brand-only pieces (beam, light pool, spill, tickets, wordmark animation) in the app. Those belong to `landing/`.
- No bottom sheets or modals in the logging flow. The reason prompt is inline.

## Adding a component

1. Check the visual sheet. If it is not there, design it in `app/design-system/index.html` first (all variants and states, light and dark), following the existing style.
2. Create `app/src/core/design/components/<kebab-name>/index.tsx` (private sub-parts beside it), built from primitives and tokens. Props: variants as unions, `size` where relevant, accessibility props required.
3. Export it from `app/src/core/design/components/index.ts`.
4. Add it to the catalogue (Storybook or gallery screen) with every state.
5. Do not add it to this skill. The folder is the list.

## Brand vs app

The brand (warm brown-black, beam, light pool, spill, image grade, ticket and screen frames, the animated wordmark) is for the landing page and marketing. It is built in `landing/`, never in `app/`. Brand reference: `branding/board.html`, `branding/visual-identity.md`.

## Before you finish

- [ ] No literal colours, fonts or sizes in feature code.
- [ ] Looks right in both light and dark.
- [ ] Used existing components where possible, and any new one went into `core/design/components`.
- [ ] Touch targets 44px+, labels and roles set.
- [ ] Orange used for the action or the lit state only.

## References

- Visual spec: `app/design-system/index.html`. Tokens: `app/design-system/tokens.ts`. Rules and open questions: `app/design-system/README.md`.
- Build spec: `context/features/ui-component-library.md`.
- Decisions: `context/decisions.md`.
