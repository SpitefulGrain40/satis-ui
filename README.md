# satis-ui

The **Satis design system** as a real React component library — the source of
truth that Claude Design syncs from and the app later adopts. Implements
`SATIS_DESIGN_SYSTEM.md` (palette, Literata + serif numerals, components).

## Stack
React + TypeScript, Vite (library build → `dist/`), Storybook.

## Scripts
```bash
npm install
npm run storybook        # explore components at localhost:6006
npm run build            # typecheck + library build → dist/
npm run build-storybook  # static Storybook → storybook-static/
```

## Components
- **Brand**: `Wordmark`, `Mark` (app icon)
- **Core**: `Button`, `Card` + `Stat`, `Badge`, `BottomNav`, `ProgressBar`, `Input`
- **Success**: `Check`, `CompletionItem`, `GoalHitCard`, `Milestone`
- **States**: `EmptyState`, `Skeleton`
- **Charts**: `BarChart` (state colouring), `TrendChart`, `MultiSeriesChart`

Each has a Storybook story. Tokens live in `src/tokens.css`.

## Key behaviours baked in
- **Numerals always Literata** — digit-only `unicode-range` face ahead of the
  system stack (`--satis-sys`), so every figure is serif with no markup.
- **BottomNav active state** — icon + label + cream keyline under the word.
- **ProgressBar graduated** — sage (0–60%) → honey (61–90%) → success (91–100%);
  `metric="ceiling"` turns red above 105% (calories), `metric="floor"` stays
  success above 100% (protein).
- **Success green reserved** — only wins (checks, goal hit, PR/milestone).

## Sync to Claude Design
From a Claude Code session logged into your claude.ai (Pro) account:
```bash
cd path/to/satis-ui
claude
› /design-sync
```
It detects the Storybook, builds the components, and uploads them so the Claude
Design agent builds with these real, shippable parts.
