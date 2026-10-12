# Legal checklist — closed

Not legal advice; Elliana is not a lawyer. This is a finite, decided checklist so
the question stops being open. Written 10Oct2026 at Kyle's request, to clear
legality *before* writing code.

**The stop rule:** if an item below is satisfied, it's done. This list is not
expected to grow. The one circumstance that warrants a real lawyer is an actual
letter arriving, or a decision to monetize seriously later.

---

## A. Content inventory — what's in the app, item by item

| # | Content | Status | Rule |
|---|---|---|---|
| 1 | Game **mechanics** (once-per-game, what a mode does) | **Free to use** | Ideas/systems aren't copyrightable. Reimplement freely. |
| 2 | **Stat numbers** (range, dice, area) | **Free to use** | Facts aren't copyrightable; thin compilations get thin protection. |
| 3 | **Rules prose** (exact card sentences) | **Paraphrase only** | The expression is protected. Never paste. Rewrite in our own words. |
| 4 | **Flavor text** | **Omit entirely** | Purely creative expression, no functional need, zero upside. |
| 5 | **Names** — Warhammer 40,000, Kill Team, Elucidian Starstriders, Privateer Support Assets | **Referential use OK** | Used to say what the app is *for*. Requires the disclaimer in §B. Never styled as a brand or logo. |
| 6 | **Logos & iconography** — GW logo, KT logo, aquila, skull devices, heraldry, insignia | **Never** | Core trademark + copyright. Also what makes art read as *theirs*. |
| 7 | **Official fonts/typefaces** | **Never** | Separately licensed. Use open fonts (OFL / Google Fonts). |
| 8 | **Official artwork & photography** | **Never** | Strongest protection, and the category GW actually enforces. |
| 9 | **Photos of Kyle's own painted models** | **Avoid in the public build** | He owns the photograph, but it depicts their sculpt — a derivative. Tolerated in practice, unnecessary here. Fine as a private drawing reference. |
| 10 | **Card / datasheet visual design** | **Don't replicate** | Their card layout is trade dress. Our targeting-solution card must look like our own UI, not their datasheet. |
| 11 | **Ship art (the SVG hull)** | **Original, non-traced, genre-styled** | *Highest live risk in the project.* Rules in [06-publishing-posture.md](06-publishing-posture.md): never trace official art, stylize toward "gothic warship" not one vessel, omit all iconography from §A6. |
| 12 | **Third-party reproductions** (KTCards and similar community card tools) | **Not a safe source** | A third party reproducing GW text does not launder it — copying from them is still copying GW. Card tools are verbatim *by design*, since rules accuracy is their purpose. Their own ToS may also bar bulk reuse. **Use as a reading convenience, paraphrase ourselves.** |
| 13 | **Sound effects** | **CC0 or licensed only** | No game or film audio. Pull from CC0 sources, keep a credits file with each source + license. |

### Paraphrasing workflow (per firing mode)

1. Read the card (physical, or a community tool — as a *reading* convenience).
2. Take the **stat numbers verbatim** — facts, unprotectable.
3. Write the **mechanic in our own sentence.** e.g. *"Once per battle. Choose a
   point on the board; every operative within 3\" takes a hit."*
4. Take **nothing else** — no flavor text, no distinctive phrasing.

About twenty minutes for a whole kill team, and it clears item 3 and item 12 at
once.

## B. Presentation & conduct

- [ ] **Footer disclaimer**, on every view: *"Unofficial fan project. Not
      affiliated with, endorsed, or sponsored by Games Workshop. Warhammer
      40,000, Kill Team and related marks are trademarks of Games Workshop Ltd."*
- [ ] **Never imply official status** — no "official," "licensed," "partnered."
- [ ] **No GW marks in the domain name.** A domain containing `warhammer*` or
      `killteam*` is a distinct and much stronger trademark problem than
      referential use in body text. Pick a neutral domain.
- [ ] **No GW iconography in the favicon, app icon, or social preview image.**
- [ ] **No ads, no paywall, no "pay to unlock."** Donations framed as a
      thank-you jar only, never tied to features. (Decision:
      [06-publishing-posture.md](06-publishing-posture.md).)
- [ ] **Never trademark or brand-register** anything using their terms.
- [ ] **Comply-fast plan** if contacted: don't argue, don't go public about it,
      de-brand via the config swap, keep the tool. Drafted response not needed in
      advance; the architecture *is* the plan.

## C. Non-GW legal items (real, and easy to miss)

- [ ] **Own code license:** MIT on the repo if public. Note that licensing the
      *code* does not license the *data* — keep any GW-derived data out of the
      repo or clearly marked as unlicensed fan content.
- [ ] **Font licenses:** OFL / Google Fonts, no embedding of restricted faces.
- [ ] **Sound licenses:** CC0 preferred; maintain `CREDITS.md` with source + license per file.
- [ ] **Privacy / cookie law:** as designed there is **no analytics, no cookies,
      no accounts, no network calls** — only `localStorage`. That means **no
      consent banner and no privacy policy are required.** Adding analytics
      changes this; if ever wanted, use a cookieless provider and add a short
      privacy note.
- [ ] **Donation platform:** its ToS applies, and payouts attach Kyle's **real
      legal name** to the project. Accept that consciously.
- [ ] **Donation tax treatment:** in the US, donations tied to a project you
      publish are generally **income**, not gifts, and platforms report earnings.
      At single-digit-dollar scale this is trivial but not zero — just know it
      isn't tax-free.
- [ ] **Warranty disclaimer:** "provided as-is, verify against the official
      rules" — protects against anyone blaming the app for a rules mistake, and
      reinforces that it isn't a substitute for the product.
- [ ] **Hosting ToS:** Cloudflare Pages free tier permits commercial use.
      Vercel's Hobby tier does not — avoid it for anything with a donation link.

## D. The escape hatch, written down so it stops being a worry

**Worst case is not a lawsuit. Worst case is localhost.**

Risk ladder, each rung a config change rather than a rewrite:

| Rung | Configuration | Exposure |
|---|---|---|
| 1 | Public, branded, free, donations | current plan |
| 2 | Public, de-branded generic tool | low — swap data file + SVG + name |
| 3 | Private unlisted link / home-screen PWA | none |
| 4 | **Localhost on Kyle's laptop** | none, and nothing can ever remove it |

Because **content lives in data files from P1 onward**, the *same codebase* serves
all four rungs. No work done on this project can be wasted by a legal outcome —
only re-skinned. That is the entire point of the content-as-data requirement.

---

## Verdict

Every item above is either already decided or a one-line task at P2.5. **The
legal question is closed; the remaining blockers are creative ones** (rules
paraphrasing, hull reference, names) — see
[05-open-questions.md](05-open-questions.md). Go build.
