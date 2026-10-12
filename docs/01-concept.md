# Concept

## Purpose, in Kyle's words (10Oct2026)

> "The point of this app is just so someone has a cool and interactive way to
> watch their resources in real time. I don't want it to do anything else
> mechanically for rules."

Every future feature gets checked against that sentence. If it isn't *watching
your own resources, attractively, in real time*, it's out of scope.

## The vessel is ours

**Renamed 11Oct2026.** The ship is the ***Zephyr*** — Kyle's own voidship,
created for a Rogue Trader campaign he ran. Not GW's vessel, not a reproduction
of one. Project folder: `ktzephyr`.

This is a reframe, not a dodge, and it changes what the project *is*: from
"GW's ship, reproduced" to "**my** voidship, which happens to provide support to
a kill team." What that leaves on screen:

| Layer | Whose |
|---|---|
| The vessel, her name, her identity | **Ours** |
| The hull art (original schematic) | **Ours** |
| Structure, interaction, ceremony, design | **Ours** |
| Paraphrased stat numbers and keywords | the only GW-derived layer |

That last row is already the safest and most swappable content in the project,
which means **the de-branding hedge is effectively pre-applied**. Strip the data
file and the *Zephyr* is still there, intact, with her guns, helm and armory.
That would cost a dataset, not a product.

**It does not loosen anything else.** Paraphrase-only and never-trace still apply
in full — the rename improves the frame, not the content rules. Written down
explicitly so it's never read as permission to get loose.

## Why this exists

The Elucidian Starstriders have **Privateer Support Assets** — atmospheric
barrages called down from a voidship in orbit — here, the **_Zephyr_**. Each firing mode can be used
**once per game**. That constraint is the whole hook: an app where the central
interaction destroys its own button is more interesting than any dashboard.

Practical side benefit: the rules text lives on the screen you're already
holding, so no flipping through the book mid-turn.

## Core fantasy

> You are standing on your own voidship, and you are deciding to fire on a planet.

The once-per-game limit is not a UI inconvenience to design around. It is the
emotional engine. A battery that goes cold and stays cold is more satisfying
than any animation we could put in front of it.

## The one design rule

**Ceremony on the way in, finality on the way out.**

Every interaction decision gets checked against that sentence. Firing should
take deliberate effort (multi-step, hold-to-confirm). Having fired should look
permanent and slightly costly. Resetting should be *harder* than firing, or the
finality is fake.

## Two views, two jobs

Kyle's exterior idea and the interior bridge idea were merged. They are not
equal tabs you flip between — each has a distinct job, and **moving between them
is the ceremony**.

| View | Job |
|---|---|
| **Exterior broadside profile** | Fleet status board. At a glance: what do I have left? Left open all game. |
| **Interior bridge** | Firing authority. Where a shot is actually committed. |

Flow: see the ship → pick a battery → camera flies *inside* → confirm and fire →
camera flies *back out* → watch that battery go cold.

You earn the view change by making a decision, instead of clicking a tab.

### Why the exterior view carries the state (Kyle's insight)

On a bridge HUD, "expended" is a grey rectangle — a bookkeeping fact. On the
hull, "expended" is a cold, dark gun battery that used to be lit. Same
information, but the physical version actually *reads as loss*. The exterior
profile is therefore the canonical display of state, and the bridge is a
transient place you visit to commit.

## Spatial logic: three regions

Kyle's addition, 10Oct2026 — it turns the app from a barrage tracker into a
**ship's status board**:

| Location | Holds | Behavior |
|---|---|---|
| **Flank gun decks** | Privateer Support Assets | **Irreversible** — fire once, cold forever |
| **Helm / bridge castle** | Command Points, Warrants of Trade | **Reversible** — counters up and down all game |

Permanent things live on the guns; fluid things live at the helm. The geography
tells you which interaction you're in, so the two never get confused.

Note the helm isn't purely reversible — Warrants are one-way too. The honest
split is *fire* (gun decks) vs *paperwork* (helm), and the materials carry it:
heat and scorch on the flank, wax and ink at the helm. See
[../data/warrants-of-trade.md](../data/warrants-of-trade.md).

The armory has its own rhythm again — filled once at setup, referenced all game.
See [../data/equipment-armory.md](../data/equipment-armory.md).

**Regions affect each other.** *Consideration* (helm) grants a fifth equipment
slot (armory); *Coordinate* (helm) grants a CP (helm). Neither is auto-applied —
the app surfaces the consequence and the player acts on it.

**CP counters skip the ceremony** — tap up, tap down, no authorize/hold/fire.
That's deliberate: reserving the ceremony for the genuinely irreversible action
is what keeps it meaningful.

Scope note: this grows P1, and it's worth it. A tracker that handles CP is one
you keep open all game rather than opening twice.

## Hardpoint mapping

Each firing mode maps to a **thematically correct** hardpoint on the hull, never
an arbitrary one, so the physical placement *teaches* the weapon — "the prow one
is the precise one" gets remembered without reading the card.

**Resolved 10Oct2026 now that the real profiles are in hand.** Five modes, five
placements: prow lance, dorsal battery, flank broadside, forward ventral
launcher, aft ventral bay. Full table and reasoning in
[../data/firing-modes.md](../data/firing-modes.md).

## Hull art direction: a schematic, not an illustration

Decided 10Oct2026. The hull is rendered as a **technical line drawing** — what a
targeting console would plausibly display: blueprint strokes, section lines,
hardpoint callouts, a faint grid. Not a painted hero shot.

Three reasons, and they all point the same way:

1. **Risk collapses.** Detail is what carries copying; a low-detail schematic
   doesn't contain enough information to resemble a specific protected
   illustration. This is the project's highest-risk item, largely solved by a
   stylistic choice.
2. **More thematic, not less.** A tactical overlay belongs on a warship bridge. A
   painting doesn't.
3. **Easier and more readable.** Lighting a hardpoint, cooling it to grey, adding
   scorch — trivial on clean line art, fiddly on an illustration. Stays legible
   at phone size.

Gothic character comes through **proportion and silhouette** — long, narrow,
prow-heavy, spired dorsal spine — rather than ornament.

### Structural vocabulary (from Kyle's mood reference, 10Oct2026)

Extracted from GW-derivative profile art he supplied to communicate intent. The
reference itself is **not a tracing source** and lives gitignored in
`reference/`. What's taken is structure, which is genre- and age-of-sail-derived:

- **Length-to-height ratio of roughly 5:1 to 7:1.** The single biggest cue that
  reads "voidship" rather than "spaceship." Pure proportion, nobody's property.
- **Horizontal banding** — each hull divides into a few long stripes: gun deck
  band, hull plate band, machinery band. Legible at small size.
- **Repeated rectangular modules along the flank** — the gun deck. Structurally
  just gun ports from a ship of the line. Ideal hardpoints: regular, countable,
  individually lightable.
- **Stepped dorsal superstructure**, terracing up toward the stern — the castle.
- **Armored prow/beak**, a distinct mass from the hull.
- **Engine block astern** — clustered nozzles, the one place with glow.
- **Two-tone livery** — hull plate plus one strong accent doing most of the
  identity work.

**Dropped:** aquilas, winged skulls, heraldry, specific class silhouettes, the
Imperial Navy livery. In schematic line art most of these are absent anyway.

**Originality lever:** the accent color carries most of the "which fleet is this"
signal. The *Zephyr* gets **Kyle's own accent color**, ideally matching how he's
actually painted the kill team — recognizably his, structurally identical,
zero risk.

### Color: green phosphor CRT (11Oct2026)

**All UI chrome is a green-phosphor terminal.** Hardpoints, hover readouts, the
weapon cards, the helm — green text and green line art on near-black, as 40k
depicts its cogitator screens.

Why it's a strong fit:

- **It is the schematic direction, colored.** Line art on black *is* what a
  phosphor screen looks like, so the art direction and the look are the same
  decision rather than two competing ones.
- **It collapses the palette problem.** One hue, varied by brightness. A
  hardpoint's whole life — ready, armed, firing, cooling, cold — becomes a
  luminance ramp rather than five separate colors.
- **The "accent color" question largely dissolves** (see
  [05-open-questions.md](05-open-questions.md)): phosphor green is the accent.
  Kyle's team colors can still appear, but as a secondary mark rather than the
  identity.

Proposed luminance/hue ramp, to be tuned in the build:

| State | Treatment |
|---|---|
| Ready | mid phosphor green, steady |
| Hovered | brighter green, slight bloom |
| Armed | **amber** — classic second CRT phosphor, reads as warning |
| Firing | white-hot core |
| Spent | **red, and visibly broken** — see below |

### Color hierarchy: art wins (12Oct2026, Kyle)

**Full-color art takes visual priority over the green theme. The phosphor UI sits
*behind* it.** Readability for the user beats in-world consistency — a green
monochrome CRT couldn't really display a cyan plasma core, and that's accepted.

Why it's the stronger choice, not just the easier one: color is the eye's
strongest signal. With all chrome monochrome and **only** the weapon art in
color, color stops being decoration and becomes *meaning* — "this is the thing
you are looking at." An all-green screen would be weaker, because nothing equally
saturated stands out.

**The discipline this requires:** nothing else may become colorful. Every colored
pixel elsewhere dilutes the art's priority. The **amber armed state** is the one
sanctioned exception, because it carries information rather than flavor.

Practical consequence: guns are drawn in full color and displayed untinted. The
CSS phosphor-tint option was considered and rejected.

### Spent hardpoints are red, not grey (12Oct2026, Kyle)

Supersedes the earlier "dim grey, dead phosphor" note. **A spent battery goes
red, stays hoverable, and cannot be fired.**

Why red beats grey: grey *recedes*, red *announces*. Which battery is gone is
information you need at a glance, not something that should fade into the hull.
Keeping it hoverable preserves its reference value — the card still opens, so it
remains useful even when the gun isn't.

This is a sanctioned use of color under the hierarchy rule above, because it
carries information rather than flavor.

**Accessibility constraint, mandatory:** red–green is the most common
colorblindness axis (~8% of men). **Red must never be the only difference.** The
spent sprite (`hardpointSPENT.png`) must also differ in *shape* — a slash, a
cracked rim, a hollowed center — so it reads without color at 7×7. Cheap, since
the pipeline is already frame-based.

Optional period texture, used sparingly: faint scanlines, slight bloom/glow,
subtle flicker. Enough to read as a CRT; not so much it hurts to use at a table.

**Legal note:** green-on-black phosphor terminals are real 1970s–80s hardware and
a generic retro-computing look, decades older than 40k. The *aesthetic* is free.
The reference screenshot (`reference/mood-ref-green-crt-DO-NOT-TRACE.png`) is
GW-derivative and is mood only — never traced, never published, gitignored.

### Reference upstream, not sideways

Basing the design on *another game's* ships only swaps whose IP is being echoed.
Instead draw on the shared vocabulary all of them borrowed from, which is nobody's
property:

- **Age-of-sail ships of the line** — the literal origin of broadside gun decks;
  HMS Victory has the hardpoint row already. 18th century, public domain.
- **Gothic cathedral architecture** — flying buttresses, spires, rose windows,
  ribbed vaults. Real buildings, and the actual source of the "gothic starship"
  look.
- **Industrial / brutalist forms** for the enginarium end.

Copy the homework's *sources*, not the homework.

## Architectural boundary: track, never adjudicate

**The app tracks state. It never adjudicates outcomes.** Adopted 10Oct2026 on
Kyle's reasoning, and binding on all future features.

No dice rolling, no damage calculation, no hit probabilities, no odds readouts.
The app displays what's on the card and remembers what's been spent. Everything
that resolves the game happens on the table.

Four reasons, two of them Kyle's:

1. **Legal — substitution.** Resolving the game requires implementing their
   rules *as logic* (how Piercing reduces defence dice, how Lethal shifts the
   crit threshold, how Torrent chains). That's the line between displaying facts
   and encoding a system: a tool that resolves the game reads as a **substitute**
   for the product rather than a companion to it, and substitution is the
   argument that actually bites.
2. **It would break the de-branding hedge.** Rules *data* swaps out in a config
   file; rules *logic* is Kill Team-shaped throughout the codebase. See
   [06-publishing-posture.md](06-publishing-posture.md).
3. **Trust — players don't trust a website that rolls for them** (Kyle). And it
   imports a support burden: every unlucky roll becomes "your site is rigged."
   Physical dice are also the game's social ritual, visible to both players.
4. **It would upstage the ceremony.** The barrage is the climax; a dice result
   arriving afterward either anticlimaxes it or steals it.

This boundary pre-empts a whole family of scope creep. Any future feature that
computes an outcome is out of scope by default.

## Non-goals

- Not a full Kill Team app. One team, one mechanic.
- No accounts, no backend, no multiplayer (see the boundary note in
  [03-state-model.md](03-state-model.md)).
- Not a rules authority — it displays Kyle's own transcribed card text.
