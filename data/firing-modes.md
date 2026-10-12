# Firing modes — reference

The five Privateer Support Asset weapon profiles. Source of truth for the data
file the app will load later. **Not code.** Supplied by Kyle 10Oct2026.

**Legal note:** this file contains only (a) stat numbers, which are facts and
unprotectable, (b) rule keyword names, which are short functional terms, and
(c) **our own paraphrases** of what those keywords do. No verbatim rulebook prose
and no flavor text. This file is therefore safe to publish — see
[../docs/07-legal-checklist.md](../docs/07-legal-checklist.md).

---

## Profiles

| Mode | Atk | Hit | Dmg | Weapon rules |
|---|---|---|---|---|
| **Archeotech Beam** | 4 | 3+ | 6/7 | Heavy (reposition only), Silent, Piercing 2 |
| **Plasma Battery** | 5 | 4+ | 5/6 | Heavy (reposition only), Silent, Piercing 1, Lethal 5+ |
| **Macrocannon** | 5 | 4+ | 4/5 | Heavy (reposition only), Silent, Piercing Crits 1, Saturate, Torrent 2" |
| **Guided Shell** | 5 | 4+ | 3/4 | Heavy (reposition only), Silent, Blast 2" |
| **Cluster Bomb** | 5 | 4+ | 2/3 | Heavy (reposition only), Silent, Blast 3" |

`Dmg` is normal/critical. Every profile shares **Heavy (reposition only)** and
**Silent**, so the UI should treat those as a common footer line rather than
repeating them on every card.

### The shape of the set

A clean damage-for-area trade running top to bottom: the Beam is a single
precise, high-damage hit; the Cluster Bomb is the widest, weakest spread. That
gradient should be legible in the UI without reading the numbers — see the
hardpoint proposal below.

---

## Keyword glossary — our words, **pending Kyle's verification**

Written from understanding, not copied. **Kyle should check each against the
official rules before these ship**, since wrong text at the table is the one
unacceptable bug in this project.

| Keyword | Our paraphrase | Verified? |
|---|---|---|
| **Heavy (reposition only)** | Can only be used if the operative made no move that turning point other than a Reposition. | ☐ |
| **Silent** | Usable while the operative is Concealed. | ☐ |
| **Piercing X** | The defender rolls X fewer defence dice. | ☐ |
| **Piercing Crits X** | As Piercing X, but only applies if a critical hit is retained. | ☐ |
| **Lethal X+** | Critical hits are scored on X+ instead of the usual 6. | ☐ |
| **Saturate** | The target gains no benefit from Cover for defence. | ☐ |
| **Torrent X"** | After resolving against the target, resolve again against other valid targets within X" of it. | ☐ |
| **Blast X"** | Resolve against every valid target within X" of the original target. | ☐ |

---

## Proposed hardpoint mapping

Five modes, five placements. Each one thematically matched so the position
teaches the weapon (the principle in [../docs/01-concept.md](../docs/01-concept.md)):

| Mode | Hardpoint | Why |
|---|---|---|
| **Archeotech Beam** | **Prow lance** | Single, precise, highest damage, best hit roll. Lances are bow-mounted and fire along the ship's axis. |
| **Plasma Battery** | **Dorsal battery** (on the spine) | Elevated, high-energy, the "special" weapon. Lethal 5+ makes it the gambler's pick. |
| **Macrocannon** | **Flank broadside** (the long module row) | The classic gun deck. Torrent chains along a line of targets, which mirrors a broadside firing down a flank. |
| **Guided Shell** | **Ventral launcher, forward** | Dropped downward onto the target area. Blast 2". |
| **Cluster Bomb** | **Ventral bay, aft** | Widest spread, lowest damage. Area denial, dropped from the belly. |

Gives a legible silhouette: one prow emphasis, one dorsal, one long flank row,
two ventral — which matches the structural vocabulary taken from the mood
reference.

---

## UI consequences

- **The card is a weapon profile, not a prose block.** Atk / Hit / Dmg want to be
  large and glanceable; keywords are a chip row beneath; the shared
  Heavy/Silent line is a quiet footer.
- **Per-mode firing animation**, since the five are visually distinct by nature:
  a continuous beam, a plasma arc, a broadside volley of many shells, a single
  guided descent, a scattering cluster. Cheap differentiation that makes each
  one feel like its own weapon rather than one animation recolored.
- **Order the slots by the damage/area gradient** (Beam → Cluster), so the row
  reads as a scale rather than an arbitrary list.
