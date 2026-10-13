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

## 1. The warrants: seven scrolls on a shared base

**Revised 13Oct2026** — see [10-backlog.md](10-backlog.md). Kyle wants a distinct
icon per warrant (sealed black letter for Coerce, pirate map for Explore, gold
coins for Bribe...), so these are seven separate images sharing a common scroll
base and palette language. The original recolor-one-file plan is below for the
record, and still applies to any future set that differs only by colour.

### Original plan (superseded)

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
| Hardpoint dot | **PNG pixel art, 7×7 native** | shown at 56 (8×) | Two frames: `hardpointOFF.png`, `hardpointON.png` |
| Guns (5) | **PNG pixel art, 64×64 native** | shown at 1–4× | Only loaded when a card opens |
| Warrant scroll | **1 SVG** | | Recolored per warrant |
| Background | tile or procedural | 512×512 if tiled | **Not** one long image |
| Helm panel | SVG + reused gun art | | Composed, never flattened |

Naming: lowercase-hyphenated, matching the `id` in the data files
(`macrocannon.svg`, `archeotech-beam.svg`), so asset paths can be derived from
data rather than hand-maintained.

---

## Pixel art rules (decided 12Oct2026)

The art direction is pixel art on a green-phosphor CRT, which changes the usual
raster workflow in one important way:

> **Draw at the smallest size needed and scale UP by whole numbers. Never scale
> down, and never by a fraction.**

Downscaling has to *delete* pixels, so it averages away the deliberate one-pixel
rims and highlights that make pixel art read. Upscaling by an integer duplicates
pixels exactly and stays crisp.

- **One master file per asset, at native (small) size.** Kyle's goal of avoiding
  multiple versions still holds — the master is just the *small* one.
- **Native sizes with many whole-number multiples.** 64 is ideal (×2, ×3, ×4, ×8
  all clean); 96 if more detail is needed. Avoid sizes like 80 or 50.
- **64 → 256 is perfect. 64 → 200 is a smeared mess.**
- Always pair with `image-rendering: pixelated` in CSS, or the browser smooths it.

### Current native sizes

| Asset | Native | Displayed at |
|---|---|---|
| Hardpoint dot | 7×7 | 56 (8×) |
| Gun art | **64×64** | 64 (1×) on the helm panel, 192–256 (3–4×) on the weapon card |

Picking the *smallest* required appearance as native is what lets one file serve
both the helm icon and the big card art.

## Silhouette distinctness (12Oct2026, Kyle)

**Every gun must be identifiable at a glance by silhouette and palette alone.**
Kyle's stated intent, and it's load-bearing rather than decorative: **the
hardpoint dots are all identical**, so the gun art is the *only* thing telling
you which weapon you're looking at.

Running register, to keep new art from colliding with existing art:

| Weapon | Silhouette | Palette |
|---|---|---|
| Archeotech Beam | long and thin | red / copper |
| Plasma Battery | boxy | white / cyan |
| Macrocannon | stubby, multi-barrel, exposed shell rack | grey / yellow |
| Guided Shell | horizontal torpedo, banded body, marked nose | orange / grey |
| Cluster Bomb | **vertical** capsule, cutaway showing packed bomblets | dark casing / red |

All five complete as of 12Oct2026. Closest pair is Beam vs Guided Shell (both
long, thin, horizontal); palette separates them, and tail fins on the torpedo
would separate them further if it ever reads ambiguously.

**Legibility beats literalism (Kyle, 12Oct2026).** The cluster bomb shows its
bomblets uncovered, though a real one would be sealed until mid-flight. Correct
call: an icon's job is to *communicate*, not simulate — a sealed casing would be
an unreadable grey pill. Technical illustration and game iconography break
literalism this way routinely. Apply the same reasoning to future art.

**Related principle: let the art encode the stat.** Guided Shell is Blast 2" at
3/4 damage; Cluster Bomb is Blast 3" at 2/3 — wider and weaker. "One focused
object" vs "many small scattered ones" makes that readable before anyone checks a
number.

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
