# State model

## Shape

```
engagement: {
  id,                      // increments per game
  startedAt,
  assets: [
    {
      id,                  // stable key
      name,                // firing mode name, from the real card
      hardpoint,           // which placement on the hull it lives at
      rules,               // full card text shown in frame 4
      summary,             // one-liner shown in frame 3
      spent: false,
      spentAt: null
    }
  ]
}
```

## Both views read the same object

Neither view owns anything. There is no syncing to do because there is no second
copy — both are pure functions of this one object:

- exterior reads `spent` → battery cold grey + scorch, unclickable
- bridge reads `spent` → console locked out

Plus the helm resources, which are reversible counters rather than one-shot
assets:

```
  helm: {
    commandPoints: 0,              // freely up/down
    warrantSealsUsed: 0,           // 0..4, the shared budget
    approvedOps: false,            // gates Adaptable Terms
    warrants: [ { id, name, when, effect, spent, spentAt } ]   // 7 of them
  }
```

Same persistence rules. **Three distinct state kinds**, on purpose:

| Kind | Example | Behavior |
|---|---|---|
| One-shot | gun hardpoints | spend once, never recoverable |
| Budgeted one-shot | warrants | spend once *and* draw on a shared pool of 4 |
| Free counter | command points | up and down all game |

The budgeted kind is the only one with a **derived lockout**: when
`warrantSealsUsed === 4`, every unspent warrant becomes unavailable without being
individually spent. Derive that at render time — never write it into each
warrant's `spent` flag, or the reset and the display will disagree.

And the armory:

```
  armory: {
    sealed: false,                 // locked once the engagement begins
    slots: [ { id, name, used } ]  // 4, or 5 once Consideration opens the fifth
  }
```

`commandPoints` is **unbounded** (no CP ceiling in the game), so it renders as a
numeric counter rather than a pip row — lay out for two comfortable digits.

A fourth behavior joins the three above: the armory's per-item `used` flags are
**reversible**, unlike every other spent-state in the app, because not all
equipment is single-use and a mis-tap must cost nothing.

### `pinnedId` (12Oct2026)

**At most one card may be pinned**, so the pinned hardpoint's id lives on the
page, not in any Hardpoint. This is the `selectedId` referred to elsewhere, with
a clearer name.

Hover stays local (pure CSS inside each Hardpoint) and is **suppressed entirely
while `pinnedId` is set**.

**Ephemeral, never persisted:** camera position, which card is open, animation
progress, hover state. If it can be re-derived, don't store it.

## Persistence

In-memory alone is enough *while the tab is open*, but it dies on a refresh, on
a backgrounded tab the phone reclaims, and on a dropped device. Losing track of
what's already been fired mid-game is the one failure that actually matters, so:

- mirror the engagement object to `localStorage` on every change
- read it back on load
- wrap **both** the read and the write in try/catch — storage can be blocked or
  come back empty (private windows, cleared site data) and the app must still
  render correctly with nothing in it

Per-device, per-browser. Nothing leaves the phone.

## Security boundary

As designed: no backend, no accounts, no network calls, nothing sensitive — so
there is genuinely no attack surface worth defending. Worth stating explicitly
so it stays that way.

**The line to notice:** the moment an opponent should be able to watch the hull
from *their* phone, or a lifetime leaderboard exists, this becomes real shared
state with real write permissions — who may mark an asset spent, and what stops
anyone with the link from clearing someone else's engagement. That's a fun
stretch goal and a deliberate architectural decision, not something to wander
into by accident while adding a feature.
