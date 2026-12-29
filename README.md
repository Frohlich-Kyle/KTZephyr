# ktzephyr — the *Zephyr*

An interactive voidship for Kill Team. A side-profile status board: fire
Privateer Support Assets from the flank gun decks (once per engagement,
permanently), track Command Points and Warrants of Trade at the helm, and keep
your equipment loadout in the midships armory.

The *Zephyr* is the name of a voidship I gave to my players in a Rogue Trader
game long ago. It felt like the only fitting name for a personal ship while
trying to avoid at least some protected words.

**Live at https://ktzephyr.com** — React + Next.js + TypeScript, static export,
Cloudflare, auto-deploying from `main`.


**New to React?** Start at [09-react-notes.md](docs/09-react-notes.md).

## Docs

| File | What's in it |
|---|---|
| [data/firing-modes.md](data/firing-modes.md) | The five weapon profiles, keyword glossary, hardpoint mapping |
| [data/warrants-of-trade.md](data/warrants-of-trade.md) | The seven warrants, the 4-seal budget, helm UI consequences |
| [data/equipment-armory.md](data/equipment-armory.md) | The armory: behavior, where its list comes from, sealing |
| [docs/01-concept.md](docs/01-concept.md) | Core fantasy, the two views, design rules everything else obeys |
| [docs/02-storyboard.md](docs/02-storyboard.md) | The nine frames, layout sketches |
| [docs/03-state-model.md](docs/03-state-model.md) | State shape, persistence, security boundary |
| [docs/04-build-plan.md](docs/04-build-plan.md) | Tech choice, P1/P2/P3 phasing |
| [docs/05-open-questions.md](docs/05-open-questions.md) | What's still needed, and from whom |
| [docs/06-publishing-posture.md](docs/06-publishing-posture.md) | IP stance, risk ranking, hull art rules, publish tiers |
| [docs/07-legal-checklist.md](docs/07-legal-checklist.md) | Finite, closed checklist: content inventory, conduct, non-GW legal items, escape hatch |
| [docs/08-asset-pipeline.md](docs/08-asset-pipeline.md) | What to draw, what *not* to draw, formats, compression, loading |
| [docs/09-react-notes.md](docs/09-react-notes.md) | React & Next.js concepts written against this app — start here when coding |
| [docs/10-backlog.md](docs/10-backlog.md) | What's left to build, weighted — start here when picking up work |
| [docs/decision-log.md](docs/decision-log.md) | Dated record of what was decided and why |

## How to keep these current

These are a running memory, not a spec written once. When something changes:
append to the decision log with a date and the *reason*, then edit the affected
doc in place so it always reads as the current truth. The log holds the history;
the docs hold the present.
