# Build plan

## Tech choice

**Decision 11Oct2026, superseding the vanilla-HTML plan: React + Next.js +
TypeScript, statically exported, hosted on Cloudflare Pages.**

### Why, honestly
The app does not technically need a framework. **Kyle chose it to learn React and
Next.js**, which essentially every AI product company expects — that is a
legitimate and sufficient reason, and it was made with the trade-off understood
rather than by default.

### Does it make the app worse to run? No.

| | Vanilla | React + Next (static export) |
|---|---|---|
| First-load JS | ~5–15 KB | ~90–120 KB gzipped |
| Load on a bad connection | instant | a few hundred ms slower, **once** |
| After first load / PWA | identical | identical |
| Runtime, 5 dots + counters | identical | identical |
| Hosting cost | $0 | **$0** |
| Build step | none | yes |

At this scale React's overhead is below anything perceivable. The framework tax
only appears with thousands of elements or heavy per-frame work; neither applies.

### Where React genuinely fits this app
- It is **component-shaped** already: `Hardpoint`, `WeaponCard`, `HelmCounter`,
  `WarrantSeal`, `ArmoryRack`.
- The state is unusually good practice: three kinds (one-shot, budgeted
  one-shot, free counter) plus a **derived** lockout. A better exercise than any
  tutorial todo list, and the kind of thing interviewers probe.
- Content-as-data and React's `map()` model reinforce each other — the data files
  literally generate the UI.

### Stack decisions, chosen for job-relevance
1. **`output: 'export'`** — static files, no server; preserves the
   "nothing to attack" posture.
2. **App Router**, not Pages Router — what current jobs use.
3. **`useReducer`, not Redux/Zustand** — right tool at this size; a state library
   here would be a code-review red flag.
4. **TypeScript** — the biggest employability delta, and these data shapes are
   small enough to learn on.

### Hosting: Cloudflare Pages, deliberately not Vercel
Vercel's Hobby tier is non-commercial, and a donation link sits squarely in that
grey area — Pro is ~$20/mo. **Next.js is not Vercel**: a static export is just
files. Cloudflare Pages' free tier permits commercial use, so hosting stays $0.
Verify current terms at signup. Only real cost: an optional custom domain
(~$10–15/yr); otherwise a free `*.pages.dev` subdomain.

### The one performance rule
**Never drive animation through React state** — see
[09-react-notes.md](09-react-notes.md) §8.

Ship art: hand-drawn **SVG** — see [08-asset-pipeline.md](08-asset-pipeline.md).

## Phases

### P1 — usable at a table
- exterior broadside profile with real hardpoints
- rules cards (frames 3 and 4) — **paraphrased, never verbatim** — loaded from a
  separate data file. Content-as-data is a hard requirement, not a preference:
  it's the de-branding fallback and the user-supplied-teams feature at once. See
  [06-publishing-posture.md](06-publishing-posture.md)
- authorize → hold-to-confirm → expended
- helm: CP counter (tap up/down, no ceremony), plus the 4-seal Warrant budget
  and 7 warrants grouped by timing, with the all-grey lockout at four seals
- Approved Ops toggle at engagement start (gates Adaptable Terms)
- armory: 4 free-text racks + the Consideration-gated 5th, seal-on-start with
  hold-to-reopen, reversible per-item used toggles
- state object + `localStorage` + reset
- **hard cuts instead of camera moves**, static art

Deliberately unpolished: the thing is playable in an evening, and then every bit
of P2 polish lands on something already in use.

### P2 — the feel
- camera dive and pull-back (frames 5 and 8)
- cooldown glow: white-hot → dull red → cold grey
- screen shake, drifting starfield, reticle lock

### P2.5 — shippable to other people
- footer disclaimer + donation link (one outbound `<a>`, no embedded scripts)
- deploy to **Cloudflare Pages** (decided; see tech choice above)
- user-supplied teams/ships: let visitors add their own assets rather than only
  the bundled ones
- armory option C: bundled equipment list with free-text fallback (only once the
  free-text interaction has proved itself)

### P3 — the trimmings
- **PWA**: web manifest + icon (trivial), then a service worker for offline use
  (the fiddliest piece in the project). Gives the home-screen-app feel with no
  store listing — see [06-publishing-posture.md](06-publishing-posture.md)
- sound + mute
- engagement log panel
- accumulating scorch marks
- lifetime shots-fired tally
- gothic panel chrome and a real type pass
