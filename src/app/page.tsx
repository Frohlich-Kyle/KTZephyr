"use client";
import { useState } from "react";

import Hardpoint from "@/components/Hardpoint";
import WarrantBay from "@/components/WarrantCard";
import { weapons } from "@/data/weapon";
import { WARRANT_SEALS } from "@/data/warrantoftrade";


export default function Home() {
  //things that need to be remembered by react
  const [usedWarrants, setUsedWarrants] = useState<string[]>([]);
  const [pickedEquipment, setPickedEquipment] = useState<string[]>([]);
  const [numVictoryPoints, setNumVictoryPoints] = useState<number>(0);

  //static values to keep in mind, but dont change except at the start
  const warrantsUsed = usedWarrants.length;
  const warrantsLocked = warrantsUsed >= WARRANT_SEALS;
  const equipmentCapacity = usedWarrants.includes("consideration") ? 5 : 4

  //for pinning windows
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  //entire block for using privateer support assets
  const [isShaking, setIsShaking] = useState(false);
  const [reloadingId, setReloadingId] = useState<string | null>(null);

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
    }, 300); // Matches animation duration
  };
  const triggerReload = (id: string) => {
    setReloadingId(id);
    setTimeout(() => {
      setReloadingId(null);
    }, 300); // Matches animation duration
  };

  //keeps track of weapon spent state
  const [spentWeapons, setSpentWeapons] = useState<string[]>([]);
  //when a weapon is used, its spent stat is updated
  function fireWeapon(id: string) {
    triggerShake();
    setSpentWeapons([...spentWeapons, id]);
  }
  //keeps track of rapid gunnery state, outside of weapons
  const [spentRapidGunnery, setRapidGunnery] = useState<boolean>(false);


  //reloads a spent weapon using rapid gunnery
  function rapidGunnery(id: string) {
    setSpentWeapons(spentWeapons.filter((w) => w !== id));
    setRapidGunnery(true);
    triggerReload(id);
  }

  return (
    <>
    {/* shown only in portrait */}
    <div className="flex flex-1 flex-col items-center justify-center bg-black text-green-400 landscape:hidden">
        <p className="text-2xl tracking-[0.3em]">PLEASE ROTATE YOUR DEVICE</p>
        <p className="mt-4 text-sm tracking-widest text-zinc-500">
          To avoid more headaches and pain, also turn on rotation lock.
        </p>
    </div>

    <div className={`flex flex-1 flex-col items-center justify-center bg-black text-zinc-200 ${isShaking ? "shake" : ""}`}>
      <h1 className="text-5xl font-light tracking-[0.3em]">ZEPHYR</h1>
      <p className="mt-6 text-sm tracking-widest item-center text-zinc-500">
        Sword-Class Frigate
      </p>
    {/* temporary to watch whats currently pinned */}
    <p className="text-green-400">pinned: {pinnedId ?? "none"}</p> 

      <svg viewBox ="100 -200 700 800" className="w-full max-w-5xl">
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
              reloading={reloadingId === w.id}
            />
        ))}

          <WarrantBay x={250} y={40} usedWarrants={usedWarrants} spent={false} />
      </svg>

    </div>
    </>
  );
}