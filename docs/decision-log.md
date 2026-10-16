# Decision log

Append-only. New entries at the top. Record the *reason*, not just the outcome —
the reason is what's still useful in three months.

## 2026-10-16 — deployed: ktzephyr.com is live

- **Live at https://ktzephyr.com**, Cloudflare, auto-deploying from `main`.
- **Domain bought through Cloudflare Registrar**, so the zone was already in the
  account and attaching it was two clicks — no nameserver change, no propagation
  wait.
- **Static export confirmed working.** `output: "export"` + `images: { unoptimized: true }`
  produce `out/` (~1.1MB). Verified standalone with `npx serve out` — a dumb file
  server with no Next.js knowledge runs the whole app. That test is the proof the
  app needs no server.
- **Had to remove `cacheComponents: true` and `partialPrefetching: true`** from
  `next.config.ts`. Both enable Partial Prerendering, which errors with
  `Invariant: PPR cannot be enabled in export mode`. They were create-next-app
  defaults providing server-side features this app can't use anyway.
- **First deploy failed in an instructive way.** The Workers flow's default
  `npx wrangler deploy` found no config, guessed "Next.js app", and auto-ran the
  **OpenNext adapter migration** — which converts the app to run as a *server* on
  Workers. It then failed looking for `.next/standalone/`, which a static export
  doesn't produce. Nothing touched the local repo; it all happened in the build
  container.
- **Fix: a `wrangler.jsonc` declaring static assets** — `"assets": { "directory": "./out" }`.
  With a config present, wrangler stops auto-detecting and skips the adapter.
- **Naming decided:** `ktzephyr.com` kept, on Kyle's reasoning that `kt-` is an
  established convention in Kill Team community tooling (ktcards, ktdash), so it
  parses instantly for the actual audience as "a Kill Team tool called Zephyr."
  An earlier concern about GW marks in domains was overstated — `kt` is a
  two-letter abbreviation, not confusingly similar to "Kill Team" as a string.
- **Hosting account:** shared with Glenn, deliberately. Pages/Workers projects are
  independent of zones, and separate accounts would only matter for billing split
  or collaborator access. Flagged: that account now gates both, so 2FA matters.

## 2026-10-15 — firing mechanism working; Rapid Gunnery added

- **The core loop is built:** click a hardpoint to pin its card, FIRE marks the
  weapon spent, and the sprite / art greyscale / label colour all follow from one
  array. Pinning state is `pinnedId` on the page; `pinned` is derived per
  hardpoint as `pinnedId === w.id`.
- **Clicking a pinned dot again un-pins it** (toggle), so cards can be closed
  without firing.
- **Firing deliberately does NOT close the card** (Kyle). Reasoning: the player
  may still want to read the statline, and a card snapping shut on click is
  jarring. Bonus — the card visibly transitions to its spent styling in place,
  which is better confirmation than a dismissal.
- **Hover is NOT suppressed while something is pinned**, reversing the 12Oct
  decision. Kyle's reason is better: you want to compare a hovered weapon's stats
  against the pinned one. Overlap is instead avoided by **spacing hardpoints
  apart on the hull** — justified in-fiction, since the weapons wouldn't share a
  deck. **Constraint this creates: keep ~180+ viewBox units between neighbouring
  hardpoints**, since that's the card width. A staggered two-tier card layout was
  offered as an alternative and declined as potentially confusing.
- **New feature, built by Kyle unaided: Rapid Gunnery.** An equipment that
  reloads one already-spent weapon. Implemented as its own boolean state plus a
  value/handler prop pair, with the button appearing only on a spent, pinned
  weapon. Needs formal addition to the equipment design later.
- **Array idioms now in use:** add with `[...arr, id]`, remove with
  `arr.filter(x => x !== id)`. Both build new arrays — mutating would not
  re-render.
- **TypeScript gotcha worth remembering:** `w ! == id` (with a space) parses as
  `(w!) == id` — the non-null assertion, not a negated comparison. It compiles
  cleanly and means the opposite. A stray `!` after a variable is always
  suspicious.

## 2026-10-12 — WeaponPanel cancelled; the card pins instead

- **Kyle's idea, adopted:** the hover card shows name, gun art **and rules text**;
  clicking **pins** it open and reveals FIRE / dismiss beneath. There is no
  separate panel — the pinned card *is* the panel.
- **Accepted as better than the two-component design.** In the old version the
  information *moved* between hover and click, forcing a re-orient and re-read.
  Here it never moves, so the stats are readable *while* deciding — which is what
  an irreversible choice needs. Also deletes a component.
- **Unplanned benefit: it solves mobile.** No hover on a phone means a tap pins
  directly; the design degrades gracefully instead of needing a separate touch
  path. Largely answers open question 9.
- **Three consequences recorded in [02-storyboard.md](02-storyboard.md):**
  rules text needs `<foreignObject>` (HTML inside SVG) since SVG text cannot
  wrap; the box must flip above/below and left/right to avoid overflowing near
  hull edges; and **pinned suppresses hover** so two cards can never compete and
  fire the wrong gun.
- **First unavoidable React state:** `pinnedId` on the page, since only one card
  pins at a time. Hover remains pure CSS and local.

### Progress this session
First working interactive piece: `Hardpoint` renders OFF/ON/SPENT pixel frames,
hover reveals gun art and a label, `spent` greys the art and turns the label red
via a dynamic className. VT323 terminal font applied app-wide.

## 2026-10-12 — spent hardpoints are red, not grey

- **Kyle's idea: a used cannon turns red, stays hoverable, can't be fired.**
  Supersedes the earlier "dim grey, dead phosphor" treatment.
- **Accepted as the better design:** grey recedes, red announces — and which
  battery is gone is glanceable information, not something to fade away. Keeping
  it hoverable preserves reference value: the card still opens.
- Consistent with the color-hierarchy rule, since it carries information rather
  than flavor (the sanctioned exception).
- **Accessibility constraint added, mandatory:** red–green is the most common
  colorblindness axis (~8% of men), so **red must not be the only cue**. The
  spent sprite must also differ in *shape* — slash, cracked rim, hollow center —
  legible at 7×7 without color. Nearly free given the frame-based pipeline.
- Recorded in [01-concept.md](01-concept.md).

## 2026-10-12 — color hierarchy: art trumps the green theme

- **Kyle's call: full-color art wins; the green phosphor UI sits behind it.**
  Readability beats in-world consistency. The CSS phosphor-tint option was
  offered and rejected.
- **Affirmed as the stronger design, not just the simpler one:** color is the
  eye's strongest channel, so restricting it to the weapon art makes color carry
  *meaning* rather than decoration. All-green would flatten the hierarchy.
- **Follow-on constraint recorded:** nothing else in the UI may be colorful, or
  the art's priority dilutes. Amber "armed" is the sanctioned exception since it
  carries information.
- Recorded in [01-concept.md](01-concept.md).

## 2026-10-12 — pixel art sizing rules

- Kyle asked how big to draw the weapon art, wanting **one master file scaled
  down** to avoid multiple versions.
- **Corrected: that inverts for pixel art.** Downscaling deletes pixels and
  averages away the deliberate one-pixel rims and highlights; pixel art only
  stays crisp scaling **up by whole numbers**. His goal still holds — one file —
  but the master is the *smallest* size needed, not the largest.
- **Gun art: 64×64 native.** Chosen because 64 has many whole-number multiples
  (×2, ×3, ×4, ×8), it carries enough detail for a cannon without becoming an
  illustration, and it reads as the same visual family as the 7×7 hardpoint.
  Displayed at 1× on the helm panel and 3–4× on the weapon card — which is what
  lets a single file serve both.
- Rules and current native sizes recorded in
  [08-asset-pipeline.md](08-asset-pipeline.md).

## 2026-10-11 — stack switched to React/Next/TS; asset strategy set

**Supersedes the vanilla-HTML decision.** Full reasoning in
[04-build-plan.md](04-build-plan.md).

- **React + Next.js + TypeScript, static export, Cloudflare Pages.** Chosen by
  Kyle **to learn the stack** — AI product roles expect it. Recorded as an
  explicit, informed trade-off rather than a default.
- **Verified it doesn't make the app worse to run:** ~90–120 KB first load vs
  ~5–15 KB vanilla, identical afterwards, identical runtime at this scale,
  hosting still $0. The only costs are a one-time payload and a build step.
- **React genuinely fits here:** the app is component-shaped, and its three state
  kinds plus a derived lockout make it a better learning exercise than a tutorial
  app. Content-as-data and React's `map()` reinforce each other.
- **Sub-decisions for job-relevance:** App Router; `useReducer` not Redux/Zustand
  (a state library at this size is a code-review red flag); TypeScript;
  `output: 'export'`.
- **Kyle caught an inconsistency worth recording:** he asked why hosting was $0
  given Vercel would likely force ~$20/mo once a donation link exists. Correct —
  **the $0 is from *not* using Vercel.** Next.js ≠ Vercel; a static export is
  just files, and Cloudflare Pages' free tier permits commercial use.
- **Correction to earlier advice:** `next/image` optimization doesn't run under
  static export. Set `images: { unoptimized: true }` and compress manually.
- **Asset strategy set** — [08-asset-pipeline.md](08-asset-pipeline.md). Three of
  Kyle's planned image types shouldn't be images: the seven warrant scrolls are
  **one SVG recolored seven ways**; the scrolling background is a **tile or
  procedural parallax**, not one long image; and the hull must be **SVG** because
  a raster can't have hardpoints lit individually. Helm composes reused gun art
  rather than flattening it.
- **React primer written** — [09-react-notes.md](09-react-notes.md) — at Kyle's
  request, since he is learning React on this build and didn't want the concepts
  to live only in a conversation. Written against the Zephyr, not generic
  examples, with a glossary.
- **Still open:** mobile hover approach (always-visible callout labels vs
  tap-to-reveal). Shapes the layout; needed before coding the hull.

## 2026-10-11 — renamed: the ship is the *Zephyr*

- **The voidship is now the *Zephyr*** — Kyle's own ship, created for a Rogue
  Trader campaign he ran. Supersedes *New Dawn* (GW's vessel) entirely.
- **Reframe, not a dodge.** The project goes from "GW's ship, reproduced" to
  "Kyle's voidship, which supports a kill team." Vessel, art, structure and
  design are all his; the only GW-derived layer left is the paraphrased stat
  data — already the safest and most swappable content in the project. **The
  de-branding hedge is now effectively pre-applied:** delete one data file and
  the *Zephyr* survives intact.
- **Explicitly does not loosen anything else.** Paraphrase-only and never-trace
  still apply in full. Recorded in [01-concept.md](01-concept.md) so the rename
  is never read as permission.
- **Folder renamed `~/ktzephyr`** (Kill Team Zephyr). Kyle chose plain and
  functional over flavored naming — public-facing naming deliberately deferred
  as premature.
- **Flagged for later:** `kt` is a GW-mark abbreviation. Harmless in a private
  folder name; revisit if it ever reaches a *domain*, where marks are a stronger
  problem than in body text (see [07-legal-checklist.md](07-legal-checklist.md) §B).
- Elliana proposed flavored names (Zephyr Actual, Bridge of the Zephyr, etc.) —
  declined as premature. Parked in case a public name is ever wanted.

## 2026-10-10 — armory added; CP unbounded

- **CP ceiling: none.** Renders as a numeric counter, not a pip row. Lay out for
  two comfortable digits.
- **Accent color and hull sketch: Kyle will do both himself**, in his own time.
  No longer blocking anyone but him.
- **New third region: the armory** (Kyle). Midships, below decks — tracks the
  4 equipment options picked at the start of a battle. Completes the ship's
  anatomy: flank = guns, helm = command, midships = stores.
- **First cross-region link discovered:** *Consideration* (a warrant, at the
  helm) grants an additional equipment option, so the armory's capacity can
  become 5. Handled the same way as Coordinate's +1 CP — **not auto-applied**,
  but *surfaced*: a dimmed fifth rack appears with a hint and the player opens
  it. The app points at consequences; the player acts.
- **Equipment list source deferred to Kyle, with a recommendation:**
  **free-text racks for P1**, bundled list as a later stretch. Free text means
  zero data entry, zero added IP surface, and day-one usefulness for every kill
  team — and it keeps the app a tracker rather than a database, which is the
  stated purpose. Full comparison in [../data/equipment-armory.md](../data/equipment-armory.md).
- **A fourth interaction rhythm:** guns are used during play, the helm is touched
  throughout, the armory is **filled once at setup then referenced**. It is
  primarily an input surface that becomes a display.
- **Sealing adopted:** the bay locks when the engagement begins, reopening via
  hold-to-confirm. Ceremony, not enforcement — the app must never refuse to be
  corrected.
- **Per-item `used` toggles are reversible**, unlike every other spent-state in
  the project, because plenty of equipment isn't single-use and a mis-tap must
  cost nothing. Recorded as a deliberate exception to the finality rule.

## 2026-10-10 — warrants received; purpose statement adopted

- **Purpose statement, Kyle's own words, now at the top of
  [01-concept.md](01-concept.md):** "a cool and interactive way to watch their
  resources in real time... nothing else mechanically for rules." Every future
  feature gets checked against it.
- Seven **Warrants of Trade** supplied and paraphrased into
  [../data/warrants-of-trade.md](../data/warrants-of-trade.md).
- **Structurally richer than the guns: two constraints at once.** Up to 4 per
  battle (shared budget) *and* each usable only once, from a pool of 7. Introduces
  a third state kind — "budgeted one-shot" — alongside one-shot hardpoints and
  the free-floating CP counter.
- **Derived lockout, not written state:** at four seals every unspent warrant
  greys out without being individually spent. Must be computed at render time;
  writing it into each warrant's `spent` flag would desync reset and display.
- **Two visual vocabularies for "spent" adopted:** fire and scorch on the gun
  decks, wax and ink at the helm. Same mechanic, opposite materials — you always
  know which half of the ship you're looking at.
- **The fourth seal is treated as a dramatic beat**, the helm's equivalent of a
  battery going cold.
- **Approved Ops becomes a setting**, gating Adaptable Terms. Configuration, not
  adjudication.
- **Coordinate's +1 CP is deliberately not auto-applied** — the player moves
  their own counter, per "track, never adjudicate."
- **Deferred to Kyle:** whether to let the player declare the current phase so
  the app can highlight which warrants are legal now. Sits near the adjudication
  boundary. Default meanwhile: static grouping by timing window.

## 2026-10-10 — no dice rolling, ever (architectural boundary)

- Question raised by the arrival of real Atk/Hit values: should the app roll?
  **Kyle: no**, on two grounds — (1) it would look more game-like and invite
  harsher GW attention, (2) players won't trust a website that rolls for them.
- **Both correct, and the first is sharper than stated.** Rolling requires
  implementing their rules *as logic*, which crosses from displaying facts to
  encoding a system — the substitution argument, which is the one that actually
  bites. It would also break the de-branding hedge, since rules logic is Kill
  Team-shaped throughout the code while rules data is a swappable file.
- Added reasons: a roller imports a support burden ("your site is rigged"),
  removes the game's social dice ritual, and would **upstage the ceremony** by
  landing a result right after the barrage climax.
- **Promoted from a decision to a standing boundary: "the app tracks state, it
  never adjudicates outcomes."** No dice, damage calculators, probabilities or
  odds readouts. Pre-empts a whole family of future scope creep in one line.

## 2026-10-10 — five firing modes received; hardpoint mapping resolved

- Kyle supplied all five Privateer Support Asset profiles: **Archeotech Beam,
  Plasma Battery, Macrocannon, Guided Shell, Cluster Bomb.** Recorded in
  [../data/firing-modes.md](../data/firing-modes.md).
- **The paraphrasing workflow worked exactly as designed.** That file holds stat
  numbers (facts), keyword names (short functional terms) and *our own* glossary
  paraphrases — no verbatim prose, no flavor text. It is therefore publishable,
  unlike the gitignored `reference/` art. Proof the content-as-data posture is
  practical, not theoretical.
- **Glossary paraphrases are flagged unverified.** Written from understanding;
  Kyle must check each before they ship. Wrong rules text at the table is the one
  unacceptable bug in this project.
- **Hardpoint mapping resolved:** prow lance (Beam), dorsal battery (Plasma),
  flank broadside (Macrocannon — Torrent chaining mirrors a broadside down a
  flank), forward ventral launcher (Guided Shell), aft ventral bay (Cluster
  Bomb). Yields one prow emphasis, one dorsal, one long flank row and two
  ventral, matching the structural vocabulary from the mood reference.
- **Set has an inherent gradient** — damage-for-area, Beam through Cluster. Slots
  get ordered along it so the row reads as a scale rather than a list.
- **All five share Heavy (reposition only) and Silent**, so those become a common
  footer rather than repeated chips.
- **New UI direction:** the card is a weapon profile (large Atk/Hit/Dmg, keyword
  chips) rather than a prose block, and each mode gets its own firing animation —
  beam, plasma arc, broadside volley, guided descent, scattering cluster.

## 2026-10-10 — mood reference received; app expands to a status board

- Kyle supplied GW-derivative profile art (fan/game sprites, orange-and-grey
  Imperial Navy livery) to communicate the look. **Role: intent reference, never
  a tracing source.** Stored in `reference/`, gitignored, never published.
  Structural vocabulary extracted into [01-concept.md](01-concept.md) —
  proportion, banding, module repetition, prow mass, engine block, two-tone
  livery. Iconography dropped.
- **Originality lever identified:** the accent color carries most of the
  fleet-identity signal in that art. The *New Dawn* gets Kyle's own accent color,
  ideally matching his painted models — same structure, recognizably his.
- **Scope expansion, Kyle's idea: helm counters.** Guns on the flank, **Command
  Points and Warrants of Trade at the helm.** Turns a barrage tracker into a
  ship's status board.
- **The spatial logic is the valuable part:** irreversible things live on the gun
  decks, reversible things live at the helm. Geography disambiguates the two
  interaction types, and helm counters deliberately skip the
  authorize/hold/fire ceremony so the ceremony stays meaningful where it matters.
- Accepted into P1 despite growing it — a tracker that handles CP is one you keep
  open all game instead of opening twice.
- **New blockers:** number of firing modes, number and behavior of Warrants of
  Trade, realistic CP ceiling, accent color.

## 2026-10-10 — text sourcing corrected; hull becomes a schematic

- **Confirmed plan:** public host, free, **Ko-fi** donation link, rules only and
  no flavor text.
- **Corrected assumption:** Kyle planned to take text from **KTCards**, assuming
  it was "correctly scrubbed." It isn't — a third party reproducing GW text
  doesn't launder it, and a card tool is verbatim by design because rules
  accuracy is its entire purpose. Use it to *read* from; paraphrase ourselves.
  Workflow added to [07-legal-checklist.md](07-legal-checklist.md).
- **Hull art direction decided: schematic, not illustration.** Technical line
  drawing as a targeting console would display it. Chosen because detail is what
  carries copying — a low-detail schematic can't meaningfully resemble a
  specific protected artwork — and because it's simultaneously more thematic and
  easier to animate. Largely solves the project's highest-risk item via a
  stylistic choice rather than a compromise.
- **Reference discipline: upstream, not sideways.** Kyle suggested basing designs
  on another game's ships (Void War). Rejected as merely swapping which IP is
  echoed; instead reference age-of-sail ships of the line, real gothic cathedral
  architecture, and industrial/brutalist forms — the sources the whole genre drew
  from. Recorded in [01-concept.md](01-concept.md).

## 2026-10-10 — legality closed out before any code

- Kyle wanted every legal detail settled **before** writing code, to avoid
  sinking time into something that might have to be thrown away. Delivered as a
  finite checklist: [07-legal-checklist.md](docs/07-legal-checklist.md) — content
  inventory item by item, conduct rules, non-GW legal items, and the escape hatch.
- **Reframe recorded, because it's the actual answer to the worry:** no work on
  this project can be wasted by a legal outcome. Content-as-data means the same
  codebase serves public-branded, public-generic, private-unlisted, and
  localhost-only — branding is a config file, not an architecture.
- **Kyle's own framing adopted as the risk model:** "no problem if I just
  transition to localhost and run it on my laptop." Worst case isn't a lawsuit,
  it's a private toy. Written into the docs as a four-rung ladder.
- **Caveat stated:** legality here can't be resolved to certainty — no license,
  no safe-harbor list, discretionary enforcement — so the checklist has an
  explicit stop rule rather than inviting indefinite research.
- **Items worth noting that weren't on anyone's radar:** no analytics/cookies
  means **no consent banner or privacy policy needed**; donations are taxable
  income rather than gifts; a GW mark in a *domain name* is a much stronger
  trademark problem than referential use in body text; their card layout is trade
  dress, so our card UI must look like ours.

## 2026-10-10 — project goes public, free, donation-supported

**Goal change, not a design change.** Kyle restated the intent: open it to
others, and ideally monetize — one-time unlock preferred, donations acceptable —
to offset expected Vercel costs.

- **Chosen: public, Starstriders framing kept, free, optional donation link, no
  paywall.** Picked from four options; full reasoning and the rejected
  alternatives in [06-publishing-posture.md](06-publishing-posture.md).
- **Why no paywall:** commercial use is the biggest escalation factor in GW
  enforcement; public + branded + paid is the highest-risk configuration there
  is. Donation funding is what surviving community tools actually do.
- **The cost premise was wrong, which removed the pressure:** a static PWA needs
  no server and hosts for $0. Vercel Hobby also bans commercial use, so a paywall
  would have forced ~$20/mo Pro — paying for hosting only needed because of the
  paywall. Moving to **Cloudflare Pages**.
- **Big simplification:** donations = one outbound link = **zero payment code.**
  No entitlement checks, license keys, webhooks, tax handling, or privacy policy
  for payment data. Planned paid-tier features simply become free, which deletes
  feature-tiering from the design entirely.
- **Insurance policy adopted — content-as-data, promoted to a P1 requirement.**
  Ship name, hull SVG, asset names and paraphrased rules all live in data files,
  never hardcoded, so de-branding is a config swap rather than a rewrite. Same
  work enables user-supplied kill teams and ships, which also dilutes how much
  shipped content is GW's. Hedge and feature are the same build.
- **Rules text must be paraphrased, not verbatim**, now that it's published.
- **Hull art is now the top live risk**, being public *and* branded. Art rules
  from the previous entry apply in full.
- Added: footer disclaimer, and P2.5 as the "shippable to other people" phase.

## 2026-10-10 — native app / app store rejected, PWA adopted instead

- Kyle floated shipping as an app on the theory that apps are harder for GW to
  take down. **Inverted:** a store listing is the single easiest takedown target
  — dedicated IP complaint forms, pulled by default, plus indexed listings, real
  developer identity, and a commercial read. Full reasoning and the resilience
  ranking: [06-publishing-posture.md](06-publishing-posture.md).
- **But the underlying want is legitimate** and separable: home-screen icon,
  full-screen, works offline at a table with no signal. That's a **PWA**, which
  costs a manifest and a service worker and exposes nothing.
- Added to P3: manifest + icon trivial, service worker deliberately last because
  offline caching is the fiddliest piece of the whole build.
- Native stays rejected unless the project ever needs to reach other people —
  which tier 2 already says it doesn't.

## 2026-10-10 — IP risk ranking corrected (Kyle was right)

- Kyle independently researched the earlier posture and came back with close to
  the opposite conclusion: rules are the flexible, usable part; art is the
  constrained part. **He was right; the first version of
  [06-publishing-posture.md](06-publishing-posture.md) had it backwards.**
- Reconciliation: *mechanics* and *stat numbers* aren't copyrightable at all
  (ideas and facts), so only **verbatim prose** is protected — a far narrower
  constraint than "rules text is the main exposure." Meanwhile images are
  strongly protected, an original drawing depicting their ship is still
  derivative, and GW enforcement history is overwhelmingly visual.
- **Reverses a design claim:** the hand-drawn SVG hull does *not* sidestep the IP
  question. It avoids copying their image file, nothing more, and the hull is the
  app's centerpiece. New hull art rules recorded: never trace official art,
  stylize toward the gothic-voidship genre rather than the specific vessel, omit
  aquilas/heraldry/insignia.
- **Softens a P1 constraint:** paraphrasing mode text is sufficient for a public
  build, so the gitignored data file becomes a preference (verbatim accuracy at
  the table) rather than a requirement. Keeping the separate data file anyway —
  it's good structure regardless.
- Unchanged: intended home is still tier 2, private, where none of this is live.

## 2026-10-10 — publishing posture recorded

- Kyle asked whether the folder should be renamed to avoid GW scraping. **No** —
  local filenames are not scrapeable; only published surface is. Folder keeps its
  name.
- **Corrected mid-conversation:** Elliana had assumed *New Dawn* was Kyle's own
  invention; he pointed out it is the in-lore name of Elucia Vhane's ship.
  Accepted. Doesn't change the posture, just sharpens it: *New Dawn* stays
  internal, any public face wears an original name.
- **Real risk is verbatim rules text (copyright), not the names (trademark).**
  Full ranking and the three publish tiers: [06-publishing-posture.md](06-publishing-posture.md).
- **Intended permanent home is tier 2** — a private, unlisted page. It's a tool
  for one person at a table and does not need an audience.
- **Structural consequence accepted into P1:** rules text lives in its own data
  file from day one, so changing tiers is a gitignore line instead of a refactor.
- Preferred public name if ever needed: **Once Per Engagement**.

## 2026-10-10 — ship name confirmed

- **The voidship is the _New Dawn_.** Folder name `ElucidianStarstridersNewDawn`
  is intentionally team + ship: the app is built for the Elucidian Starstriders
  specifically, not as a generic voidship toy, so the team name belongs in the
  project's identity even though the in-app title card shows the ship.
- Follows from that: if this ever grows to other kill teams, it's a *new*
  project rather than a generalization of this one. Closes open question 2.

## 2026-10-10 — project opened, storyboard only

- **Premise:** interactive voidship for the Starstriders' Privateer Support
  Assets; once-per-game firing modes you click to inspect and "fire."
  Explicitly a fun/practice project.
- **Two competing views merged rather than chosen between.** Elliana proposed an
  interior bridge looking down at the planet; Kyle proposed an exterior side
  profile with gun placements along the hull in a line, 40k-style. Combined:
  exterior = status board, interior = firing authority, and the camera move
  between them is the ceremony.
- **Exterior view holds the canonical state, on Kyle's reasoning:** a greyed-out
  battery on a hull reads as real loss, where a greyed rectangle in a HUD reads
  as bookkeeping. Physicalizing "expended" is the point.
- **Design rule adopted:** ceremony on the way in, finality on the way out.
  Reset must be harder than firing.
- **Hold-to-fire over click-to-fire,** because a hold can be released and a
  click can't be taken back.
- **Tech: single self-contained HTML page, SVG ship.** Next.js deferred, not
  rejected forever — see [04-build-plan.md](04-build-plan.md).
- **Persistence: in-memory + `localStorage` mirror.** Kyle asked whether session
  memory was enough; it is while the tab lives, but refreshes and reclaimed
  background tabs make it a real risk, and losing track mid-game is the one
  failure that matters.
- **No backend by design.** Security boundary noted for the day multiplayer or a
  leaderboard is wanted.
- **Blocked on:** real rules text, ship name, silhouette reference.
