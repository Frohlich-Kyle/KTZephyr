"use client";
import { useState } from "react";

import Hardpoint from "@/components/Hardpoint";
import { weapons } from "@/data/weapon";
import { WarrantOfTrade, WARRANT_SEALS} from "@/data/warrantoftrade"


export default function Home() {
  //things that need to be remembered by react
  const [spentWeapons, setSpentWeapons] = useState<string[]>([]);
  const [usedWarrants, setUsedWarrants] = useState<string[]>([]);
  const [pickedEquipment, setPickedEquipment] = useState<string[]>([]);
  const [numVictoryPoints, setNumVictoryPoints] = useState<number>(0);

  //static values to keep in mind, but dont change except at the start
  const warrantsUsed = usedWarrants.length;
  const warrantsLocked = warrantsUsed >= WARRANT_SEALS;
  const equipmentCapacity = usedWarrants.includes("consideration") ? 5 : 4

  //for pinning windows
  const [pinnedId, setPinnedId] = useState<string | null>(null);


  function fireWeapon(id: string) {
    setSpentWeapons([...spentWeapons, id]);
  }

  const [spentRapidGunnery, setRapidGunnery] = useState<boolean>(false);

  function rapidGunnery(id: string) {
    setSpentWeapons(spentWeapons.filter((w) => w !== id));
    setRapidGunnery(true);
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black text-zinc-200">
      <h1 className="text-5xl font-light tracking-[0.3em]">ZEPHYR</h1>
      <p className="mt-6 text-sm tracking-widest item-center text-zinc-500">
        Sword-Class Frigate
      </p>
    {/* temporary to watch whats currently pinned */}
    <p className="text-green-400">pinned: {pinnedId ?? "none"}</p> 

      <svg viewBox = "120 -80 650 360" className="w-full max-w-5xl">
          {weapons.map((w) => (
            <Hardpoint 
              key={w.id}
              weapon={w}
              spent={spentWeapons.includes(w.id)}
              pinned={pinnedId === w.id}
              onSelect={() => setPinnedId(pinnedId === w.id ? null : w.id)}
              onFire={() => fireWeapon(w.id)}
              spentRapidGunnery={spentRapidGunnery}
              onRapidGunnery={() => rapidGunnery(w.id)}
            />
        ))}
        
      </svg>
    </div>
  );
}