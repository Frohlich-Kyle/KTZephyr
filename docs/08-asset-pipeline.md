# Asset pipeline

Planned assets (Kyle, 11Oct2026): an image per gun (5), the ship, a scrolling
background, an image per warrant (~7), and the helm panel. Not exhaustive.

**The headline: three of those shouldn't be images at all.**

---

## The format rule

> **Flat, geometric, line-based → SVG. Painted, textured, shaded → WebP.**

Given the schematic art direction in [01-concept.md](01-concept.md), most of this
project lands on the SVG side — which is also the side that's tiny, scalable and
animatable.

---

## 1. The warrants: one scroll, not seven

Kyle's own description was "slightly recolored text scrolls." That is **one SVG
recolored seven times**, not seven files.

Draw the scroll once with `fill="currentColor"` (or a CSS custom property), then:

```jsx
<Scroll className={`warrant warrant--${w.id}`} />
```

Seven visuals, one file. Changing the look later means editing one drawing. The
same technique covers worn / stamped / sealed states.

## 2. The background: generate it, don't draw it

A single very long image is the expensive path — large file, still loops, and it
bakes speed and depth into the artwork.

Two cheaper routes:

- **Seamless tile** (~512×512) repeated with CSS `background-repeat` and
  translated slowly. Scrolls forever.
- **Procedural stars** — a few hundred dots generated once (canvas or SVG) in
  **two or three parallax layers** at different speeds. Near stars drifting
  faster than far ones reads as real depth for almost no bytes.

Either way, speed and density become numbers to tune rather than art to redraw.

## 3. The hull and guns: SVG, for function not just size

**A raster hull can't have its hardpoints lit individually** — that would need a
separate overlay image per gun per state. As SVG, each battery is an element that
CSS can style: amber ready, red armed, cooling, cold grey, scorched.

This is the single strongest technical argument for the schematic direction.

## 4. The helm: compose, don't flatten

Kyle's instinct was right — reuse the gun art placed on a control panel. Build
the panel as SVG/DOM and place the existing gun elements into it. Never export a
flattened composite; that would duplicate every gun image and freeze the layout.

---

## Export specs

| Asset | Format | Size | Notes |
|---|---|---|---|
| Ship hull | **SVG** | `viewBox` ~1000×300 | Hardpoints as separately named elements |
| Guns (5) | SVG, or WebP ~800px wide | | Only loaded when a card opens |
| Warrant scroll | **1 SVG** | | Recolored per warrant |
| Background | tile or procedural | 512×512 if tiled | **Not** one long image |
| Helm panel | SVG + reused gun art | | Composed, never flattened |

Naming: lowercase-hyphenated, matching the `id` in the data files
(`macrocannon.svg`, `archeotech-beam.svg`), so asset paths can be derived from
data rather than hand-maintained.

---

## Compression — we don't get Next's optimizer

Static export means `next/image` optimization is **off**
(`images: { unoptimized: true }`). Compress before committing:

- **Squoosh** (browser, good for one-offs)
- **`sharp` CLI** if it's worth scripting

Ballpark targets: full-screen WebP background in the low hundreds of KB; a gun
image well under 100KB. **The failure mode is shipping raw PNGs** — that's how a
project like this quietly becomes 10MB.

## Loading strategy

React gives most of this for free: **a weapon card isn't in the component tree
until something is selected, so its image isn't fetched until then.** Only the
hull and background need to load up front.

One refinement worth building: **prefetch a gun's image on hover / first tap of
its dot**, so the card opens with art already present instead of flashing empty.
Small touch, feels expensive.

## Where files live

`/public`, referenced as `/guns/macrocannon.svg`. Served as-is, no processing.
Paths belong in the data files alongside `x`/`y` — assets are content, not code
(see [01-concept.md](01-concept.md)).
