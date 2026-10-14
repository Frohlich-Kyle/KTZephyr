// The five Privateer Support Assets.
// Source of truth for the stats: data/firing-modes.md
// Keyword wording is paraphrased, not copied — see docs/07-legal-checklist.md

export type Weapon = {
  id: string;
  title: string;
  name: string;
  art: string;
  atk: number;
  hit: string;
  dmg: string;
  keywords: string[];
  x: number;
  y: number;
};

// Keywords are listed in full per weapon, in the game's own ALPHABETICAL order,
// so each entry reads exactly as the printed profile does and can be verified
// line by line. Do not re-sort or deduplicate these.
export const weapons: Weapon[] = [
  {
    id: "macrocannon",
    title: "Mars Pattern",
    name: "Macrocannon",
    art: "/art/guns/macrocannon.png",
    atk: 5,
    hit: "4+",
    dmg: "4/5",
    keywords: ["Heavy (Reposition only)", "Piercing Crits 1", "Saturate", "Silent", 'Torrent 2"'],
    x: 220,
    y: 180,
  },
  {
    id: "guided-shell",
    title: "Vortex",
    name: "Guided Shell",
    art: "/art/guns/guided-shell.png",
    atk: 5,
    hit: "4+",
    dmg: "3/4",
    keywords: ['Blast 2"', "Heavy (Reposition only)", "Silent"],
    x: 320,
    y: 180,
  },
  {
    id: "cluster-bomb",
    title: "Jovian Missile Battery",
    name: "Cluster Bomb",
    art: "/art/guns/cluster-bomb.png",
    atk: 5,
    hit: "4+",
    dmg: "2/3",
    keywords: ['Blast 3"', "Heavy (Reposition only)", "Silent"],
    x: 420,
    y: 180,
  },
  {
    id: "archeotech-beam",
    title: "Star-flare",
    name: "Archeotech Beam",
    art: "/art/guns/archeotech-beam.png",
    atk: 4,
    hit: "3+",
    dmg: "6/7",
    keywords: ["Heavy (Reposition only)", "Piercing 2", "Silent"],
    x: 520,
    y: 180,
  },
  {
    id: "plasma-battery",
    title: "Ryza Pattern",
    name: "Plasma Battery",
    art: "/art/guns/plasma-battery.png",
    atk: 5,
    hit: "4+",
    dmg: "5/6",
    keywords: ["Heavy (Reposition only)", "Lethal 5+", "Piercing 1", "Silent"],
    x: 620,
    y: 180,
  },
];
