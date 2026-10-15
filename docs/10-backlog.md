# Backlog

Kyle's own list, 13Oct2026, with weight estimates. Ordered as he gave it, not by
priority.

## 1. Ship art, and mapping hardpoints onto it
- Draw the hull (schematic, SVG — see [01-concept.md](01-concept.md) and
  [08-asset-pipeline.md](08-asset-pipeline.md))
- Place the five hardpoints on it

**Weight: art, not code.** Once the hull exists, mapping is editing `x`/`y`
numbers in `src/data/weapon.ts`. No component changes. The `viewBox` should be
set to the hull's proportions at that point.

## 2. Warrants of Trade — art and functionality
- ~~Scroll art~~ — **all seven complete, 14Oct2026**
- Data file, same shape as `weapon.ts`
- Cards, same pattern as the weapon cards

### Art plan (Kyle, 13Oct2026)

**These carry buried detail on purpose.** Coordinate's arrows are Hearts of Iron IV
battle-plan arrows; Consideration's scale weighs specific real equipment and leans
to the better one. The deep reading is never load-bearing — the surface reading
always works on its own — but don't flatten or "simplify" these details: they're
the point for Kyle, not decoration. See [[user_fulfillment_building]] in memory.

A **shared scroll base** with a different colour combination and a distinct icon
per warrant — "meant to be a fun little thing." Confirmed concepts:

| Warrant | Icon |
|---|---|
| **Explore** *(done)* | pirate treasure map — red dotted trail read **bottom-to-top** to an X, grey mountains, blue lake; cream parchment, gold edging. The brown is the paper's own curl, not a rod, so the asymmetry is deliberate |
| **Coordinate** *(done)* | converging red arrows on a blue objective — **deliberately modelled on Hearts of Iron IV battle-plan arrows**, a personal nod. Pink parchment, purple edging. Do not "fix" the abstraction |
| **Coerce** *(done)* | black envelope outlined in red — blackmail. Charcoal parchment, red edging. The palette carries the threat before the icon resolves; low contrast is deliberate, watch it at small sizes |
| **Bribe** *(done)* | stacked gold coins. Mint parchment, bright green edging. Shares a hue with the UI chrome, but **separated by value, not hue** — pale mint against a near-black panel is a large luminance gap, and every scroll's 1px **black keyline** decouples it from any background regardless of colour (Kyle, 14Oct2026). This only breaks if the panel field is ever made *light*, which is another reason to keep it dark |
| **Consideration** *(done)* | a balance scale with **two different items** in its pans (green and gold), beam tilted. Tan parchment, dark purple edging. The differing items are what make it read as *comparing two options* rather than generic justice; the tilt is a **verdict**, not just motion — the left pan holds frag and krak grenades, the right an armoured undersuit, which is the stronger pick, so the scale leans to it |

| **Adaptable Terms** *(done)* | an asymmetric **decision tree** of orange and blue tac op cards (real KT colour coding). A **green line traces the route actually taken**, appearing twice for the two choices; a bold red **X** revokes the first pick. Bone parchment, pale blue edging, shaded, mirrored so the path flows with the scroll's curve |

**Emerging system worth keeping deliberate: each warrant gets its own parchment /
edging colour pair** (Explore cream+gold, Coordinate pink+purple). At the size
these display, colour identifies a warrant before the icon resolves.

**Supersedes the "one SVG recolored seven ways" plan** in
[08-asset-pipeline.md](08-asset-pipeline.md): unique icons make these seven
distinct images. Drawing seven is simpler than compositing a base plus an icon at
this count; the shared scroll base keeps them visually unified, which was the part
that mattered.

**Weight: mostly a repeat of an established pattern.** The genuinely new part is
the **4-seal shared budget** and its derived lockout — see
[03-state-model.md](03-state-model.md).

## 3. Command Point tracker
A number with increment/decrement. **Unbounded** (no CP ceiling), so a numeric
counter rather than pips. Easiest item on the list.

## 4. Victory Point tracker  *(new 13Oct2026)*
Not previously in any doc. Behaves identically to the CP tracker — build one
counter component and reuse it for both.

**Open:** does VP need anything CP doesn't? Caps, per-turning-point breakdown,
primary vs tac op split?

## 5. Equipment / armory tracker
See [../data/equipment-armory.md](../data/equipment-armory.md) for the design.
Free-text racks, seal-on-start, reversible per-item used toggles, and the
Consideration-gated fifth slot.

**Weight: the only item with a genuinely new interaction** (text entry).

**Kyle also plans art for each piece of special equipment (13Oct2026).** Note this
implies a **bundled equipment list**, reversing the free-text recommendation for
P1 in that doc — you can't ship art for items the player types in themselves.
Decide when this item is picked up; it also re-raises the IP question, since a
bundled list is the largest block of GW-derived content in the project.

**OPEN QUESTION:** Kyle mentioned "plus an extra functionality we'll need" here
and didn't say what. Needs capturing before this is built.

---

## Already done
- Five hardpoints, data-driven, with per-weapon art, name, statline and keywords
- Three sprite states (ready / hovered / spent) with a spent colour + greyscale pass
- Hover cards laid out with `foreignObject` + flexbox
- `weapon.ts` as the single source of truth

## Next, and deliberately small
`useState` for `pinnedId` + pinning the card open with FIRE / dismiss beneath —
see [02-storyboard.md](02-storyboard.md) Frames 3–4.
