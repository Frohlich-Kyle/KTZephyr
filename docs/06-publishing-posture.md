# Publishing posture (IP)

Not legal advice. This is a deliberate, recorded stance so the question doesn't
get re-litigated every time the project moves.

## The exposure is publication, not the filesystem

A local folder name is not scrapeable by anyone. The folder (`~/ktzephyr`) is
named for convenience, not for risk reduction.

What has ever been scrapeable is *published* surface: a public repo name, a
domain, a deployed page `<title>`, a public README.

## Ranked by actual risk

**Corrected 10Oct2026 after Kyle researched it independently — the first version
of this doc had the ranking backwards.**

1. **Art and visual depiction — the real exposure.** Images are strongly protected
   expressive works, and an *original* drawing that depicts their ship is still a
   derivative work. GW's enforcement history is overwhelmingly visual: fan
   animations, 3D-printable STLs, model- and art-adjacent projects.
2. **Commercial or official-looking presentation** — ads, donations, their logos,
   their fonts.
3. **Verbatim rules prose** — the exact sentences on a card, flavor text
   especially. A narrow sliver: it's the *expression* that's protected.
4. **Trademarked names** ("Warhammer 40,000", "Kill Team", "Elucidian
   Starstriders") used to say what the app is for. Ordinary fan use.
5. ~~***New Dawn***~~ — **removed entirely 11Oct2026.** The ship is now the
   *Zephyr*, Kyle's own vessel. This line item no longer exists.

### What is *not* protected, and is therefore freely usable
- **Game mechanics.** How a once-per-game asset behaves is an idea, not
  expression. Reimplementable in our own words without restriction.
- **Stat numbers.** Range, dice counts, areas — facts, and facts aren't
  copyrightable. Thin compilations get thin protection at best.
- Community rules-reference and list-building tools have operated openly for
  years on this basis with comparatively little disruption.

**Net: "don't paste their sentences" is the whole rules constraint. The hull art
is the part that needs actual care.**

## Hull art rules (follows from the above)

The SVG hull is the centerpiece of the app, which puts it squarely in the
highest-risk category — reversing an earlier note in these docs that claimed
hand-drawn SVG "sidesteps this entirely." It only sidesteps copying their image
*file*.

- **Never trace or trace over official artwork.** The bright line; this is what
  turns genre art into a copy.
- **Stylize toward the genre, not the specific ship.** Long gothic hull, ornate
  prow, broadside gun decks, enginarium bloom astern — a widely used visual
  vocabulary rather than one vessel.
- **Omit distinctive iconography** — aquilas, heraldry, insignia, named-class
  signature features. That iconography is what makes a silhouette read as
  *theirs* instead of *a gothic warship*.
- Convenient: silhouette-with-lit-hardpoints is more readable and more app-like
  than a detailed illustration would be. The constraint and the good design agree.

## Chosen stance (10Oct2026): public, 40k-branded, free, donations only

Project goal changed mid-storyboard — Kyle wants this **open to others**, and
wanted some monetization to offset hosting. After weighing it, the chosen
configuration is **public with the Starstriders framing kept, entirely free, with
an optional donation link and no paywall.** This matches what surviving community
tools actually do.

**Why not a paywall:** commercial use is the single biggest escalation factor in
GW IP enforcement. Public + their branding + a paywall is the highest-risk
configuration available — it's the exact shape that draws a letter. Donation
funding is meaningfully safer, though not risk-free; donation-funded rules
references have still faced documented legal pressure.

**Why the hosting premise dissolved:** a static PWA with `localStorage` has no
server and costs **$0**. Vercel's Hobby tier also prohibits commercial use, so
monetizing would have forced Pro (~$20/mo) — charging money to pay for hosting
only needed *because* of charging money. Use **Cloudflare Pages** (free tier
permits commercial use) and the cost question disappears.

**Revenue realism, stated plainly:** a niche tool for one kill team in one game
makes single-digit dollars. Donations are a thank-you jar, not infrastructure
funding.

### What this stance requires

- **No verbatim card text.** Paraphrase into our own words — mechanics and stat
  numbers are unprotectable, only the exact sentences aren't.
- **Hull art rules above become the top live risk**, since the depiction is now
  public and branded. Never trace official art; stylize toward the genre; omit
  aquilas, heraldry and insignia.
- **Standard disclaimer in the footer:** unofficial fan project, not affiliated
  with or endorsed by Games Workshop; Warhammer 40,000 and Kill Team are
  trademarks of Games Workshop Ltd. Helps on the trademark/confusion axis.
- **Donation link is a plain outbound link** (Ko-fi, Buy Me a Coffee, GitHub
  Sponsors). No embedded third-party payment scripts or iframes — keeps the
  supply-chain surface at zero.
- **No accounts.** Public does not mean multi-user state; every visitor's
  progress stays in their own `localStorage`.

### Rejected alternatives, for the record

- **De-branded original tool, paid** — legally cleanest and chargeable, but
  unmarketable to the actual audience. Kept as the **fallback** (see below).
- **Private only** — the original plan, superseded by wanting to share it.
- **App store** — see the section below; worse on every axis.

## De-branding must be a config swap, not a rewrite

The insurance policy, adopted 10Oct2026. **All content lives in data files, never
hardcoded:** ship name, hull art choice, asset names, paraphrased rules text,
footer copy.

If a takedown ever arrives, compliance is: swap one data file, swap one SVG,
rename. The tool survives; only the branding is lost.

Same work also enables **user-supplied kill teams and ships**, which broadens
usefulness and reduces how much of the shipped content is GW's. The hedge and
the feature are identical — build it once.

## Consequence for the build

Content-as-data is now a **P1 structural requirement**, not a preference — see
[04-build-plan.md](04-build-plan.md). It's what makes the de-branding fallback
cheap and what lets other players add their own teams.

## Native app / app store — considered and rejected (10Oct2026)

Floated on the intuition that an app is harder for GW to take down. **It's the
opposite.** A store listing is the most convenient takedown target available:

- Apple and Google both run dedicated IP complaint forms — one submission, app
  pulled pending response, no lawyer and no cost to the complainant. A website
  has no equivalent streamlined process for trademark.
- Listings are indexed and keyword-searchable (title, description, screenshots),
  so discoverability *increases*.
- Developer accounts require real legal identity and tax details.
- A store presence reads as commercial even when free, which escalates interest.
- Screenshots would display the hull art and card text — the listing shows the
  riskiest content by design.

Resilience, roughly inverted from the intuition:

| Rank | Surface |
|---|---|
| Most resilient | private link / local install — no public surface |
| | static page on own domain — needs host/registrar contact |
| | public repo — platform DMCA, slower, counter-notice real |
| Least resilient | app store listing — one form, pulled by default |

### The app *feel* is free — build it as a PWA

What's actually wanted is the experience, not distribution: home screen icon,
full-screen with no browser chrome, works with no signal in a game store. A
**web manifest + service worker + "Add to Home Screen"** delivers all of it,
indistinguishable from a native app on a phone, with no store, listing,
developer account or review.

Also the better practice target: manifests, offline caching and install
behaviour transfer to real work in a way a hobby native build wouldn't.

**Service worker / offline caching is the fiddliest part of the project — P3,
not P1.** The manifest and icon are trivial and can land whenever.
