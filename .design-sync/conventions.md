# Satis UI — design-agent conventions

## Wrapping and setup

No provider or theme wrapper is required. Wrap the outermost element with the class `.satis-root` (or `.satis-scope` for a partial region) so that the system font and color cascade correctly:

```jsx
<div className="satis-root" style={{ background: "var(--satis-page)", padding: 24 }}>
  {/* components here */}
</div>
```

The design is **dark-mode by default** — `--satis-page` is `#0a1410` (very dark forest-green). Always set that background on your outer container; leaving it white produces an unintended light-on-light contrast failure.

## Styling idiom

Satis uses **CSS custom properties (`--satis-*`) and BEM-like utility classes (`satis-*`)** — not Tailwind, not inline styles. Use the real library components for interactive elements; use the raw classes for layout glue and typographic patterns.

**Colour tokens (use in `style` or own CSS):**

| Token | Role |
|---|---|
| `--satis-page` | Outermost page background |
| `--satis-surface` | Nav, input, and container surfaces |
| `--satis-card` | Card and chart background |
| `--satis-border` | Subtle border / track background |
| `--satis-sage` | Brand accent / primary action |
| `--satis-success` | Goal-hit green |
| `--satis-text` | Primary body text |
| `--satis-text-secondary` | Labels, captions, dimmed content |
| `--satis-clay` / `--satis-honey` / `--satis-slate` / `--satis-moss` | Series / metric colours |

**Spacing tokens:** `--satis-s1` (4px) through `--satis-s10` (40px) in multiples of 4.

**Utility classes for layout and typography:**

| Class | Purpose |
|---|---|
| `.satis-eyebrow` | 10px all-caps label (e.g. "TODAY", "GOAL HIT") |
| `.satis-bignum` | Large serif number — wrap the unit in `.satis-unit` |
| `.satis-chartcard` | Chart container (card background + padding) |
| `.satis-card` / `.satis-card--accent` | Card surface / forest-accent variant |
| `.satis-milestone` | Achievement card (forest-bright bg + success glow) |
| `.satis-goalcard` | Goal-hit card (bright success-green bg) |

**Fonts:** `--satis-serif` is Literata (serif, for numbers and headings); `--satis-sys` is the system stack with `LitNum` for digit-only runs. Components apply these automatically; in own layout glue use `font-family: var(--satis-serif)` for display numbers and headings.

## Where the truth lives

- **All tokens and component CSS:** `_ds/<folder>/styles.css` and its imports (`_ds_bundle.css`, `fonts/fonts.css`)
- **Per-component API:** `<Name>.d.ts` and `<Name>.prompt.md` in each component folder
- **Component names:** Badge, BarChart, BottomNav, Button, Card, EmptyState, GoalHitCard, Input, ProgressBar, Wordmark

## Idiomatic snippet

A daily-summary card using library components + raw utility classes:

```jsx
<div className="satis-root" style={{ background: "var(--satis-page)", padding: 24, maxWidth: 360 }}>
  <Card>
    <div className="satis-eyebrow" style={{ marginBottom: 8 }}>Today</div>
    <div className="satis-bignum">
      2 184 <span className="satis-unit">kcal</span>
    </div>
    <ProgressBar value={2184} target={2400} metric="ceiling" style={{ marginTop: 12 }} />
  </Card>
  <Button variant="primary" style={{ marginTop: 16, width: "100%" }}>
    Log a meal
  </Button>
</div>
```
