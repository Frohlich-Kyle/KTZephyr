# Warrants of Trade — reference

Source of truth for the warrants data file. **Not code.** Supplied by Kyle
10Oct2026.

**Legal note:** effects below are **paraphrased in our own words** from Kyle's
transcription — no verbatim rulebook prose, no flavor text. Timing windows name
game phases, which are functional terms. Safe to publish; see
[../docs/07-legal-checklist.md](../docs/07-legal-checklist.md).

**Verification pending:** Kyle should check each paraphrase preserves the exact
mechanic before it ships.

---

## The constraint — two dimensions, not one

- **Up to 4 may be used per battle** (a shared budget)
- **Each specific warrant may be used only once per battle**
- There are **7** to choose from

So the player spends 4 of 7, and the interesting state is *both* how many seals
remain **and** which warrants are still on the table. This is structurally
different from the gun decks, where each hardpoint is simply its own one-shot.

---

## The seven

| Warrant | When | Effect (paraphrased) | Verified? |
|---|---|---|---|
| **Consideration** | Select Operative step, after equipment options are revealed | Take one extra equipment option; it can't be one already selected. | ☐ |
| **Coordinate** | End of the Select Operative step | Gain 1 additional CP. | ☐ |
| **Coerce** | Start of the Set Up Operatives step | Opponent must set up all their operatives before you set up any. Then choose one: opponent sets up all their equipment before you set up any, **or** you may set up all your equipment before they set up any. | ☐ |
| **Explore** | As a Strategic Gambit in the first turning point | D3 friendly Elucidian Starstriders operatives wholly within your drop zone each make a free Reposition, each ending wholly within 4" of the drop zone. | ☐ |
| **Bribe** | When it's your turn to activate an operative | Skip that activation. | ☐ |
| **Seize** | Strategy phase, after the initiative roll-off | Re-roll your die. | ☐ |
| **Adaptable Terms** *(Approved Ops only)* | End of the second turning point | Swap to a new tac op or a new primary op. If a tac op is replaced, points already scored from it are discarded. | ☐ |

*(Kyle's transcription read "STRATEGIC GAMBIG" for Explore — read as Strategic
Gambit. Worth confirming.)*

### Natural grouping by timing

The seven fall into four clean windows, which is how they should be ordered on
screen:

1. **Pre-battle** — Consideration, Coordinate, Coerce
2. **First turning point** — Explore
3. **Any strategy phase** — Seize
4. **Any activation** — Bribe
5. **End of TP2** — Adaptable Terms *(Approved Ops only)*

---

## UI consequences

### The seal budget
Thematically a warrant is a **document**, so the budget reads as **four wax
seals** at the helm. Spending a warrant burns a seal and stamps that warrant
`EXPENDED`.

This gives two visually distinct vocabularies for "spent," which is a feature:

| | Spent looks like |
|---|---|
| **Gun decks** | heat → cold grey, scorched plating |
| **Warrants** | red wax, a pressed stamp, ink |

Fire and paper. Same mechanic, opposite materials, and you always know which
half of the ship you're looking at.

### Lockouts
When the fourth seal is spent, **all remaining warrants grey out together**,
even though they were never individually used. That's a meaningful and slightly
painful moment — worth showing clearly rather than silently disabling them.

### Approved Ops toggle
*Adaptable Terms* is Approved Ops only. A single setting at engagement start
(Approved Ops: on/off) greys it out when off. Configuration, not adjudication.

### Coordinate → CP
*Coordinate* grants +1 CP, which is the one place warrants touch the CP counter.
**Do not auto-apply it.** The player adjusts their own counter — consistent with
"track, never adjudicate" in [../docs/01-concept.md](../docs/01-concept.md).

### Open design question: phase filtering
Each warrant has a timing window, so the app *could* highlight which are legal
right now if the player told it the current phase. That sits near the
adjudication boundary — arguably still display-filtering rather than computing
an outcome, but it's a judgment call. **Deferred to Kyle.** Default without it:
static grouping by timing, which gets most of the benefit for none of the risk.
