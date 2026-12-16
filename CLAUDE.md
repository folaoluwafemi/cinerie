# Cinerie

A web-first (later mobile) app to log every movie and series you've watched, learn your taste, and recommend. Read `README.md` for the product and `context/` for features, decisions and to-dos.

## This is a monorepo
The repo root is **not** the React Native project. Each part has its own folder:

| Folder | What it is |
|---|---|
| `context/` | The knowledge base: ideas, to-dos, decisions, architecture, one markdown per feature. |
| `branding/` | Brand story, identity, board, kit, motifs and sample images. No product code. |
| `app/` | The React Native (Expo) app, web first. Contains the UI design system spec in `app/design-system/`. |
| `landing/` | The landing page. Where the brand's fancy pieces (beam, light pool, spill, tickets, wordmark animation) are used. |
| `api/` | The backend API (Oracle VM). |

Package manager: **pnpm** (workspaces across `app`, `landing`, `api`). Stack and hosting: `context/architecture.md`.

## Inside `app/`
`app/src/` has `app/` (Expo Router routes only), `core/` (foundations; `core/design/` holds tokens, theme, icons and the reusable components), `features/` (one folder per feature) and `tools/` (pure helpers). Import rules are in the `cinerie-design-system` skill and `context/architecture.md`.

## Always
- **Any app UI work uses the `cinerie-design-system` skill.** Build from `app/src/core/design/components`; never hard-code colours, fonts or sizes.
- Features are specified in `context/features/*.md`. Pick one up from there, and update its status when done.
- Record decisions in `context/decisions.md` and tasks in `context/todos.md`.
- Brand work uses the `brand-identity` skill and the files in `branding/`. The app UI is quiet; the brand's fancy pieces belong to `landing/` and marketing only.
