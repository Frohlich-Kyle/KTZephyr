# Storyboard

Nine frames. Frames 1-4 and 9 live in the exterior view; 5-7 are the bridge;
8 is the transition back out.

## Frame 1 — Cold open

Black, drifting starfield. The ship enters frame from the left, slow, in
silhouette — running lights only at first. Hull lighting comes up as it settles
into profile. The ship's name — **_Zephyr_** — fades up, then: *"Awaiting
orders, Rogue Trader."* One button. No nav bar —
you aren't browsing a site, you're boarding.

## Frame 2 — Broadside profile (home view)

Ship side-on, filling the width: gothic prow left, enginarium bloom right.
Hardpoints sit on the silhouette itself — **lit amber = ready** — each with a
thin leader line out to a small label. Planet limb below, stars crawling past.
Idle state should feel alive but waiting.

```
┌───────────────────────────────────────────────────────────────┐
│ ⬡ ZEPHYR                             ENGAGEMENT 04 · T+14:22    │
│                                                               │
│                  MODE B ─┐         MODE D ─┐                  │
│       ┌─MODE A           ┆                 ┆                  │
│       ┆                  ◉                 ◉                  │
│      ╱▔▔╲▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁╲                │
│    ◣▁▏  prow    ◉    ◉    ╳    ◉    ◉   ▕engine ▓▓≈≈≈         │
│      ╲▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁╱                 │
│               ▲         ▲                                     │
│          ready       EXPENDED (cold, scorched)                │
│                                                               │
│   ▁▂▃▄▅▆▇▇▇ planet limb ▇▇▇▆▅▄▃▂▁                             │
│                                              [ LOG ▸ ]        │
└───────────────────────────────────────────────────────────────┘
```

**Target viewport: landscape phone.** Used one-handed standing over a table. A
side profile wants a wide frame anyway, so the idea and the device agree.

## Frame 2b — The helm

At the bridge castle, two different things:

**Command Points** — a plain tap-up / tap-down counter. No authorize step, no
hold, no animation beyond a tick. Freely reversible.

**Warrants of Trade** — four **wax seals** representing the per-battle budget,
and the seven warrants themselves grouped by timing window. Spending one burns a
seal and stamps that warrant. One-way, like the guns, but drawn in wax and ink
rather than heat and scorch.

**The fourth seal is a moment.** When it burns, every remaining warrant greys out
together, never individually used. Show that plainly — it's the helm's
equivalent of a battery going cold, and it should land.

Visually quieter than the gun decks overall, so the eye still reads the flank as
the dramatic part.

## Frame 2c — The armory

Midships, below decks: a row of **racks**. Empty racks are dark recesses; filled
ones are lit with the item's name. A **fifth rack sits shuttered** and only opens
if *Consideration* has been spent at the helm.

Before the engagement begins this is the most editable surface in the app — tap
a rack, type a name. Once the engagement starts the bay **seals**: doors close,
editing stops. Reopening takes a hold-to-confirm, because the app must never
refuse to be corrected.

During play it's the quietest region: a reference you glance at, plus a small
**used** toggle per rack for single-use gear — reversible, unlike anything else
on the ship.

## Frame 3 — Hover: the WeaponCard (revised 12Oct2026)

The dot lights (bright frame swaps in) and a small **WeaponCard** appears just
above it: the weapon's name and a small image. Cheap and reversible. Mid-game
this alone answers "wait, did I already use the lances?"

**Revised:** the hover card now shows **name, gun art, and the rules text** —
everything except the decision. Kyle's reasoning: in a two-stage design the
information *moves* between hover and click, forcing a re-read; here it never
moves, so you read the stats while deciding.

**Terminology:** the *card* is this box. There is no separate panel — see Frame 4.

## Frame 4 — Click: pin the card (revised 12Oct2026)

**Clicking pins the hover card open** and reveals the decision beneath it — FIRE
or dismiss. Nothing is re-laid-out; the card simply stops following the mouse and
grows a pair of buttons. Still no commitment until FIRE.

**`WeaponPanel` is cancelled as a separate component.** The pinned card *is* the
panel. One component, one visual language, and the information never jumps.

### Card layout (12Oct2026, Kyle)

Content stacks **downward from the art**, in this order:

```
   [ 64×64 gun art ]
   NAME
   Atk / Hit / Dmg
   keywords (smaller)
   ── when pinned ──
   [ FIRE ]  [ dismiss ]
```

The whole block sits **above** the hardpoint (there are only ~120 viewBox units
below a hardpoint at y=180 — not enough), with the block's bottom edge just above
the dot.

**Why text-below-art rather than above:** all gun art is bottom-aligned within its
64×64 box, so every weapon's bottom edge lands at the same place regardless of
how tall it is. Text below therefore starts at a predictable point for all five.
Text *above* the art had to clear the tallest gun (the macrocannon's top-loading
magazine), which meant tuning around one weapon instead of removing the problem.

**This layout is the trigger for `<foreignObject>`.** Four stacked elements at
different font sizes, plus wrapping keywords, is not worth hand-computing `y`
offsets for — and SVG `<text>` cannot wrap at all.

### Three problems this creates, and their answers

1. **Rules text needs wrapping, which SVG `<text>` cannot do.** Use
   **`<foreignObject>`** — real HTML inside the SVG. Keeps the hull coordinate
   pinning, gains flexbox and text wrapping.
2. **The box will overflow near the hull's edges.** It must flip above/below and
   left/right based on where its hardpoint sits. Standard tooltip-positioning
   work.
3. **Hover and pinned must negotiate.** Rule: **pinned wins — hover is suppressed
   entirely while a card is pinned.** Otherwise two cards compete and the wrong
   gun could be fired.

### Why this also solves mobile

There is no hover on a phone, so a tap simply pins directly. The design degrades
gracefully rather than needing a separate touch path — which largely answers
open question 9.

## Frame 5 — `AUTHORIZE` → the dive

The camera pushes in on **that specific battery**, through the hull plating, and
arrives on the bridge oriented toward that gun — its gunnery console front and
centre, the rest of the bridge dim. You didn't go "to the bridge," you went to
*that weapon's station*. Amber → red. Reticle on the planet locks and tracks.

## Frame 6 — Hold to fire

1.5s hold, ring filling. Warning: *"This asset may be expended once per
engagement."* Releasing early aborts cleanly. A hold can be let go of; a click
can't be taken back — that's why it's a hold.

## Frame 7 — The shot, from inside

Through the bridge viewport: discharge, recoil, screen shake, bridge lighting
flickering red then settling. 3-4 seconds, no longer — it's mid-game and an
opponent is waiting. Audio is where most of the payoff lives, and needs a mute.

## Frame 8 — The pull-back and cooldown

Camera retreats back out through the hull to the broadside profile, and that
battery **cools in real time**: white-hot muzzle → dull red → cold grey over
~2 seconds, heat shimmer bleeding off the barrels. A scorch mark stays on the
plating.

*This cooldown is the single most satisfying moment in the app and costs almost
nothing to build.*

## Frame 9 — Ongoing / reset

Expended batteries stay cold grey, scorched, tagged `EXPENDED`, unclickable.
Reset is deliberately harder than firing: tucked away, hold-to-confirm, worded
as ceremony — *"Log this engagement and clear all assets?"* The hull then
relights prow-to-stern in sequence, which is its own small reward.

Optional: lifetime shots-fired tally across engagements. Costs nothing, weirdly
motivating.
