# React & Next.js — notes for this project

Written 11Oct2026 because Kyle is learning React on this build and asked for the
concepts to be recorded rather than left in a conversation. **Everything here is
written against the Zephyr specifically**, not generic tutorial examples.

---

## Glossary first

| Term | What it actually means |
|---|---|
| **Component** | A function that returns markup. `Hardpoint`, `WeaponCard`, `HelmCounter` are components. |
| **Props** | Arguments passed into a component. `<Hardpoint weapon={w} />` — `weapon` is a prop. Read-only inside. |
| **State** | Values a component remembers between renders, created with `useState`. Changing state triggers a re-render. |
| **Hook** | A function starting with `use` that plugs into React's machinery: `useState`, `useEffect`, `useReducer`, `useRef`. |
| **Render** | React calling your component functions to find out what the UI should look like right now. |
| **The tree** | The nested structure of components currently on screen. Things not in the tree don't exist — no DOM, no image fetches. |

---

## 1. The one idea: UI is a function of state

You never say *"turn that dot grey."* You say **"a spent hardpoint is grey"** and
flip a value. React re-renders and works out what to change in the DOM.

The whole app is driven by three pieces of state:

```jsx
const [engagement, setEngagement] = useState(initialEngagement); // the truth
const [hoveredId,  setHoveredId]  = useState(null);              // transient
const [selectedId, setSelectedId] = useState(null);              // transient
```

Everything else is **derived while rendering** — dot color, whether the card is
open, whether FIRE is disabled, whether the warrants are locked out at four
seals. Derived values are never stored.

**Why this matters here:** the dot and the card can never disagree, because
they aren't two things being kept in sync. They're two renderings of one value.

## 2. Data makes the UI, not hand-written copies

You don't write five dots. You map over the data:

```jsx
{weapons.map(w => <Hardpoint key={w.id} weapon={w} />)}
```

Add a sixth weapon to the data file and a sixth dot appears. This is why
`data/firing-modes.md` becoming a data file *literally generates* the interface —
and why content-as-data (see [01-concept.md](01-concept.md)) and React agree.

`key` must be a stable unique id so React can tell items apart between renders.
Never use the array index.

## 3. Hover — and the mobile trap

The events exist: `onMouseEnter` / `onMouseLeave`.

**But if hover only changes the hovered thing, use CSS, not React:**

```css
.hardpoint:hover .dot   { r: 9; }
.hardpoint:hover .label { opacity: 1; }
```

No state, no re-render, smoother, less code.

**Use state only when hovering one thing changes a *different* thing** — writing
the weapon name into a shared header readout, or dimming the other four dots.
CSS can't reach across the tree; state can:

```jsx
onMouseEnter={() => setHoveredId(w.id)}
onMouseLeave={() => setHoveredId(null)}
```

### The trap
**Hover does not exist on a phone**, and a landscape phone on a table is this
app's primary device. Any affordance that only appears on hover is invisible to
the actual user.

Open question for Kyle (see [05-open-questions.md](05-open-questions.md)):
always-visible callout labels, or tap-to-reveal then tap-to-open? Recommendation
is always-visible — the schematic look wants callout lines anyway, and the ship
reads correctly the moment it loads.

## 4. Positioning the dots — not screen x/y

Put the dots **inside the SVG** and use the SVG's own coordinate system:

```jsx
<svg viewBox="0 0 1000 300">
  <HullSchematic />
  {weapons.map(w => <circle key={w.id} cx={w.x} cy={w.y} r={6} />)}
</svg>
```

`viewBox` defines an internal space (1000×300 here) that has **nothing to do with
pixels**. A dot at `cx={620} cy={180}` sits at that spot *on the hull* forever —
phone, desktop, rotated, zoomed. The hull scales and the dots scale with it. No
media queries, no recalculation.

So position is content:

```json
{ "id": "macrocannon", "name": "Macrocannon", "x": 620, "y": 180 }
```

**Touch targets:** a 6px dot is unhittable with a thumb. Separate the hit area
from the visible mark:

```jsx
<g onClick={() => setSelectedId(w.id)}>
  <circle cx={w.x} cy={w.y} r={22} fill="transparent" />  {/* finger target */}
  <circle cx={w.x} cy={w.y} r={6}  className="dot" />     {/* what you see */}
</g>
```

## 5. The card: conditional rendering

The card isn't hidden when nothing is selected — it **isn't there at all**:

```jsx
{selected && <WeaponCard weapon={selected} onFire={...} onClose={...} />}
```

Kyle's layout (name → image → statline → special rules → FIRE) is just nested
elements inside that component.

Side benefit: because the card isn't in the tree, **its image isn't fetched
until it opens** — lazy loading for free. See
[08-asset-pipeline.md](08-asset-pipeline.md).

## 6. Updating state immutably

Build a **new** object; never edit the old one. That's how React detects change.

```jsx
setEngagement(prev => ({
  ...prev,
  assets: prev.assets.map(a =>
    a.id === id ? { ...a, spent: true, spentAt: Date.now() } : a
  )
}));
```

After this, the dot goes cold and FIRE disables **automatically**, because both
read from that one value. This is the moment the mental model clicks.

## 7. `useReducer` for this app's state

The Zephyr has four actions: `FIRE_ASSET`, `SPEND_WARRANT`, `ADJUST_CP`,
`RESET_ENGAGEMENT` (plus armory edits). That's textbook `useReducer` — one
function holding all the transition rules, instead of scattered setters.

```jsx
const [engagement, dispatch] = useReducer(reducer, initialEngagement);
dispatch({ type: 'FIRE_ASSET', id: 'macrocannon' });
```

**Do not reach for Redux or Zustand here.** The state is one object with a
handful of actions; a state library on an app this size reads as a red flag in a
code review, not a green one.

Remember the derived lockout from [03-state-model.md](03-state-model.md): at four
seals every unspent warrant becomes unavailable. **Compute that while rendering —
never write it into each warrant's `spent` flag**, or reset and display will
disagree.

## 8. The one real performance rule

**Never drive an animation through React state.** A frame counter in `useState`
re-renders the whole tree sixty times a second, and *that* would genuinely be
worse than plain JS.

- Animation belongs in **CSS** (`@keyframes`, transitions), or
- in a **`useRef`** that mutates the DOM directly without re-rendering.

React decides *that* a barrage is playing. CSS decides what each frame looks
like.

---

## How to decide these things yourself (12Oct2026)

Three questions that answer most structural decisions in this project.

### 1. SVG or HTML?

> **SVG is for pictures. HTML is for documents.**

*Does this need to sit at a specific spot in a drawing?*

- **Yes → SVG.** Hull, hardpoints, the hover card pinned above a dot. These live
  in the ship's coordinate space and must scale with it.
- **No → HTML.** Anything mostly text, that wraps, stacks or scrolls. SVG has no
  text wrapping and no flexbox; fighting it is misery.

The `WeaponPanel` is a page of text that *floats over* the ship rather than being
part of it → HTML overlay.

### 2. Where do I split a component?

> **Split by lifetime and ownership, not by appearance.**

*How many exist at once? Who decides when it appears?*

| | `WeaponCard` (hover) | `WeaponPanel` (click) |
|---|---|---|
| How many exist | five — one per hardpoint | one at most |
| Who decides | the hovered dot | the page |

Different answers → different components. This is the rule most often gotten
wrong: things that look alike often belong apart, and things that look nothing
alike sometimes belong together.

### 3. Where does state live?

> **At the lowest level that still covers everyone who needs it.**

- Hover affects only things inside one dot → stays in the dot. If CSS can do it,
  use no state at all.
- Clicking must open something owned by the page → state **lifts up** to the page.

Lift only when something *outside* needs to know.

---

## Next.js specifics

| Thing | Why it matters |
|---|---|
| **`'use client'`** | Put it at the top of any interactive component. Next renders on the server by default, and servers have no clicks. |
| **`localStorage` in `useEffect`** | It doesn't exist during server rendering. Reading it while rendering crashes or mismatches. `useEffect(() => { ... }, [])` runs only in the browser. **This one catches nearly everyone, and the error is unhelpful.** |
| **App Router** | Use it, not the Pages Router — it's what current jobs use. |
| **`output: 'export'`** | Compiles to plain static files. No server, deploys anywhere, keeps hosting free. |
| **`images: { unoptimized: true }`** | Required with static export; compress images yourself first. |

### Next.js is not Vercel
Vercel makes Next, so people assume they're a package deal. With static export
the build output is just files — host them anywhere. See
[06-publishing-posture.md](06-publishing-posture.md) for why this project
deliberately doesn't use Vercel.

---

## Troubleshooting: "I changed it and nothing happened"

**Three caches can lie to you independently:** Next's `.next` build cache, the
running dev server's in-memory state, and the browser.

### CSS changes not taking effect (hit 15Oct2026, cost ~40 min)

Turbopack sometimes fails to invalidate `globals.css`, and this project runs
Tailwind through a custom Turbopack loader in `next.config.ts`, which gives it
another place to get stuck.

**Symptom:** a CSS animation or class silently does nothing, with no error.

**Diagnose before changing any code** — check what the browser is actually being
served:

```bash
CSS=$(curl -s http://localhost:3000 | grep -o '/_next/static/chunks/[^"]*\.css' | head -1)
curl -s "http://localhost:3000$CSS" | grep -A6 'your-class-name'
```

If the served rule references something that no longer exists in your source —
an old keyframe name, a deleted property — it's stale, not broken.

**Fix, in order:**

```bash
pkill -f "next dev"
rm -rf .next
npm run dev
```

then **hard refresh** the browser (`Ctrl+Shift+R`). While iterating on CSS, keep
devtools open with **Network → Disable cache** ticked.

### The related trap

"It doesn't work" and "it works but I can't perceive it" look identical from the
outside. Before rewiring anything, crank the values to absurd levels. If nothing
moves at 20px, it's plumbing; if it throws the page around, it was only tuning.
