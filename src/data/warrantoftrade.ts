// The warrants of trade
//
// Source of truth: data/warrants-of-trade.md
// Effect wording is paraphrased, not copied — see docs/07-legal-checklist.md
//
// VERIFICATION PENDING: check each `effect` against the printed card before this
// ships. Wrong rules text at the table is the one unacceptable bug.

export type WarrantOfTrade = {
  id: string;
  name: string;
  art: string;
  // the timing window the card specifies
  when: string;
  // effect when warrant used
  effect: string;           
  // only Adaptable Terms
  approvedOpsOnly?: boolean;
  x: number;
  y: number;
};

// Up to four may be used per battle, and each one only once. The budget is
// shared across all seven — see docs/03-state-model.md
export const WARRANT_SEALS = 4;

// Ordered by timing window: pre-battle first, then as the battle proceeds.
// NOTE: x/y are placeholders until the helm is laid out on the hull.
export const warrantsOfTrade: WarrantOfTrade[] = [
  {
    id: "consideration",
    name: "Consideration",
    art: "/art/warrants/consideration.png",
    when: "Select Operative step, after equipment options are revealed",
    effect:
      "Take one extra equipment option. It cannot be one you have already selected.",
    x: 100,
    y: 100,
  },
  {
    id: "coordinate",
    name: "Coordinate",
    art: "/art/warrants/coordinate.png",
    when: "End of the Select Operative step",
    effect: "Gain 1 additional CP.",
    x: 200,
    y: 100,
  },
  {
    id: "coerce",
    name: "Coerce",
    art: "/art/warrants/coerce.png",
    when: "Start of the Set Up Operatives step",
    effect: "Your opponent must set up all of their operatives before you set up any. Then choose one: they set up all their equipment before you set up any, or you may set up all of yours before they set up any.",
    x: 300,
    y: 100,
  },
  {
    id: "explore",
    name: "Explore",
    art: "/art/warrants/explore.png",
    when: "As a Strategic Gambit in the first turning point",
    effect: "D3 friendly operatives wholly within your drop zone each make a free Reposition, each ending wholly within 4\" of the drop zone.",
    x: 400,
    y: 100,
  },
  {
    id: "seize",
    name: "Seize",
    art: "/art/warrants/seize.png",
    when: "Strategy phase, after the initiative roll-off",
    effect: "Re-roll your (initiative) die.",
    x: 500,
    y: 100,
  },
  {
    id: "bribe",
    name: "Bribe",
    art: "/art/warrants/bribe.png",
    when: "When it is your turn to activate an operative",
    effect: "Skip that activation.",
    x: 600,
    y: 100,
  },
  {
    id: "adaptable-terms",
    name: "Adaptable Terms",
    art: "/art/warrants/adaptable-terms.png",
    when: "End of the second turning point",
    effect:
      "Swap to a new tac op or a new primary op. If a tac op is replaced, points already scored from it are discarded.",
    approvedOpsOnly: true,
    x: 700,
    y: 100,
  },
];
