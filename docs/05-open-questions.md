# Open questions

Blocking P1:

## ~~1. Firing mode profiles~~ — resolved 10Oct2026

Five profiles supplied and recorded in [../data/firing-modes.md](../data/firing-modes.md).
Hardpoint mapping resolved with them.

**Still outstanding from this:** Kyle to verify the keyword glossary paraphrases
in that file. They were written from understanding, not copied, and wrong text at
the table is the one unacceptable bug.

## 2. Silhouette reference — **from Kyle**

Now narrower, since the hull is a **schematic** (see [01-concept.md](01-concept.md)):
what's needed is **proportion and layout**, not detail. A rough sketch of his own
is ideal — overall length-to-height ratio, where the prow mass sits, how many
hardpoints along the flank, whether there's a dorsal spine. Never official
artwork as a tracing source.

Resolved for free: **Kyle designs the ship himself.** He plays the hobby and knows
what these vessels should feel like, and an original design removes the last of
the art risk.

## ~~3. Donation platform~~ — resolved

**Ko-fi**, as a plain outbound link. No embedded scripts. Note that payouts
attach Kyle's real legal name to the project through the platform.

## 4. Public project name — **deferred by Kyle (11Oct2026)**

Not needed yet; naming the folder `ktzephyr` was the practical need. When a
public name is wanted, the *Zephyr* gives an original, GW-free base to build on.
Parked candidates: *Zephyr Actual*, *Bridge of the Zephyr*, *Zephyr Helm*,
*The Zephyr Standing By*. Note "Zephyr" alone is crowded in software (an RTOS, a
Jira tool), so a two-word compound is preferable.

Also note: **`kt` is a GW-mark abbreviation.** Fine in a folder name; think twice
before putting it in a public domain.

## 5. Layout numbers — **from Kyle** (partially resolved)

Firing mode count resolved: **five**. Warrants resolved: **seven, budget of
four** (see [../data/warrants-of-trade.md](../data/warrants-of-trade.md)). Still
needed:

- ~~**CP ceiling**~~ — resolved: **no limit**, so a numeric counter, not pips.
- ~~**Accent color**~~ — largely resolved 11Oct2026: **green phosphor CRT** is the
  UI's identity (see [01-concept.md](01-concept.md)). A team-color secondary mark
  is still open.
- **Hull proportions sketch** — Kyle is doing this himself, in his own time.

## 6. Phase filtering — **Kyle's call**

Should the player be able to tell the app the current phase, so it highlights
which warrants are legal right now? Useful, but sits near the "track, never
adjudicate" boundary. Default if undecided: static grouping by timing window.

## 8. Armory list source — **Kyle's call**

Free-text racks (recommended for P1), a bundled Starstriders equipment list, or
the hybrid. Comparison in [../data/equipment-armory.md](../data/equipment-armory.md).

## 7. Verification pass — **from Kyle**

Both data files carry unchecked boxes: the weapon keyword glossary in
[../data/firing-modes.md](../data/firing-modes.md) and the seven warrant
paraphrases in [../data/warrants-of-trade.md](../data/warrants-of-trade.md).
Wrong text at the table is the one unacceptable bug.

## ~~Dice rolling~~ — resolved 10Oct2026: **no**, and permanently

Promoted to an architectural boundary — see "track, never adjudicate" in
[01-concept.md](01-concept.md).

## 9. Mobile hover approach — **Kyle's call, needed before coding the hull**

Hover doesn't exist on a phone, and a landscape phone on a table is the primary
device. Options:

- **Always-visible callout labels** (recommended) — the schematic look wants
  callout lines anyway, and the ship reads correctly the instant it loads.
- **Tap to reveal the name, tap again to open the card.**

Hover then becomes a desktop-only enhancement, done in CSS. See
[09-react-notes.md](09-react-notes.md) §3.

## Smaller, decidable later

- How many firing modes are there? Drives whether the labels fit on one profile.
- Does the engagement timer (`T+14:22`) count real time from reset, or should it
  be turn-based, or dropped?
- Keep the lifetime tally across engagements, or is each game a clean slate?
- Bundle other kill teams' equivalents eventually, or keep Starstriders-only and
  rely on user-supplied data for everything else?

## Resolved

- **Ship name: _Zephyr_** (11Oct2026, superseding *New Dawn*). Kyle's own
  voidship from a Rogue Trader campaign he ran — his creation, not GW's. Folder
  renamed `ktzephyr`. A public-facing name is deliberately deferred; see
  question 4.
