# Design-sync notes — satis-ui

## Config summary
- `titleMap` strips only the last segment of the storybook title for lookup. Stories using a prefix ("Brand/Logo", "Components/States") must be mapped by their suffix ("Logo", "States").
- `cssEntry: ./dist/satis-ui.css` — the compiled stylesheet is in `dist/`, not scraped from storybook.
- `Input.cardMode: column` — Default and WithError stories render wider than a grid cell; column mode keeps both stories at full card width.

## Re-sync risks
- **Remote fonts**: "Literata" loads from Google Fonts and jsDelivr CDN at runtime. `[FONT_REMOTE]` is expected on every run; grades passing while fonts are unavailable would look fine on both panels (same fallback), so verify in a network-enabled shell.
- **Title mappings are showcase stories**: "Charts" → `BarChart`, "Logo" → `Wordmark`, "States" → `EmptyState`, "Success" → `GoalHitCard`. Each story file covers multiple exports — the mapped name is the primary/representative one. Re-sync should carry these forward unless story files change.
- **No storybook decorators**: `.storybook/preview.ts` has no decorators; `cfg.provider` is not set. If decorators are added upstream, re-run after rebuilding `sb-reference`.
