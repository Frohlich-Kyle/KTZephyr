# The Armory — design reference

Third interactive region of the ship, added 10Oct2026 at Kyle's request. Tracks
the equipment selected for the battle.

**No GW data is recorded here.** This file describes *how the armory behaves*;
what goes in it is supplied by the player at runtime (see "Where the list comes
from" below). That keeps the biggest equipment list in the game out of our
content entirely.

---

## The rule being tracked

Kill Team gives you **4 equipment options** at the start of a battle. The armory
holds what you picked, so you can see your loadout at a glance mid-game instead
of trying to remember it.

**Cross-link to the helm:** the **Consideration** warrant grants one *additional*
equipment option, so the armory's capacity can become **5**. This is the first
place two regions of the ship affect each other.

- **Not auto-applied**, consistent with Coordinate's +1 CP and the
  "track, never adjudicate" boundary in [../docs/01-concept.md](../docs/01-concept.md).
- **But surfaced**: when Consideration is spent, the armory shows a dimmed fifth
  rack with a hint, and the player taps to open it. The app points at the
  consequence; the player decides.

---

## Where the list comes from — **open question for Kyle**

| Option | How it works | Trade-off |
|---|---|---|
| **A. Free text (recommended for P1)** | Four empty racks; type a short name into each. | Zero data entry, zero IP surface, works for *every* kill team on day one. Costs autocomplete convenience. |
| **B. Bundled list** | Ship the Starstriders equipment list, pick from a dropdown. | Nicer to use; costs a large paraphrasing job and adds our single biggest block of GW-derived content. |
| **C. Hybrid (later)** | Bundled list *plus* free text for anything missing. | Best experience; only worth it once A proves the interaction. |

**Recommendation: A for P1, C as a stretch.** Equipment changes every game and
every opponent, the names are short, and typing four of them takes seconds. It
also keeps the app a *tracker* rather than a database — which is the stated
purpose — and strengthens the de-branding hedge.

---

## Interaction rhythm — different from the other two regions

| Region | Rhythm |
|---|---|
| **Gun decks** | used *during* play, one dramatic moment each |
| **Helm** | touched throughout play, repeatedly |
| **Armory** | **filled once at setup, then referenced all game** |

So the armory is primarily an **input surface that becomes a display**. It should
be the easiest region to edit before a game and the quietest during one.

### Sealing the armory
Optional and thematic: when the engagement begins, the armory **seals** — bay
doors close, racks lock, editing stops. Prevents fat-fingered mid-game edits to
a loadout that shouldn't change.

Reopening requires a hold-to-confirm, because mistakes happen and the app must
never refuse to be corrected. Ceremony, not enforcement.

### Per-item "used" toggle
Some equipment is single-use. Each rack gets a quiet **used** toggle —
**reversible**, unlike guns and warrants, because plenty of equipment isn't
one-shot and the app must not assume. A mis-tap should cost nothing.

---

## Where it sits on the ship

**Midships, below decks** — a hold or cargo bay. Thematically right for a Rogue
Trader vessel, and spatially it completes the anatomy:

| Region | Location | Holds |
|---|---|---|
| Gun decks | flank, along the hull | 5 firing modes |
| Helm | bridge castle, forward-dorsal | CP, 7 warrants / 4 seals |
| **Armory** | **midships, ventral/interior** | **4–5 equipment** |

Visual: a row of racks or lockers. Empty = dark recess; filled = lit. The fifth
rack exists but stays shuttered until Consideration opens it.
