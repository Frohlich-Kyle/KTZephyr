"use client";
import { useState } from "react";

import Hardpoint from "@/components/Hardpoint";
import WarrantBay from "@/components/WarrantCard";
import { weapons } from "@/data/weapon";
import { WARRANT_SEALS } from "@/data/warrantoftrade";


export default function Home() {
  //things that need to be remembered by react
  
  //values to keep in mind of whats been used and whats left number wise
  const [usedWarrants, setUsedWarrants] = useState<string[]>([]);
  function useWarrant(id: string){
    setUsedWarrants(prev => [...prev, id]);
  }
  const warrantsUsed = usedWarrants.length;
  const warrantsLocked = warrantsUsed >= WARRANT_SEALS;

  //various counters for tracking other selections
  const [pickedEquipment, setPickedEquipment] = useState<string[]>([]);
  const [numVictoryPoints, setNumVictoryPoints] = useState<number>(0);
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

  

  const [openModal, setOpenModal] = useState<"to do" | null> (null);

  return (
    <>
    {/* shown only in portrait */}
    <div className="flex h-screen flex-col items-center justify-center overflow-hidden bg-black text-zinc-200 px-6 text-center landscape:hidden">
        <p className="text-2xl tracking-[0.3em]">
          PLEASE ROTATE YOUR DEVICE
        </p>
        <p className="mt-4 text-sm tracking-widest text-zinc-500 ">
          To avoid more headaches and pain, also turn on rotation lock.
        </p>
    </div>

    <div className="fixed left-3 top-3 z-10 flex flex-col gap-1 border border-green-500/60 bg-green-950/90 p-2 portrait:hidden">
      <button
          onClick={() => setOpenModal("to do")}
          className="border border-green-400/70 px-2 py-1 text-[12px] text-green-300 hover:bg-green-500/20"
      >
          To Do List
      </button>
      
    </div>
    {openModal === "to do" && (
      <div
        onClick={() => setOpenModal(null)}
        className="fixed inset-0 z-20 flex items-center justify-center bg-black/70"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="...the green box..."
        >
          <div>- Pixel art of the ship itself</div>
          <div>- Victory point tracker</div>
          <div>- CP counter</div>
          <div>- Equipment hardpoint and selection</div>
          <div>- Rapid Gunnery (Equipment) automation</div>
          <div>- Consideration (Warrant of Trade) automation</div>
          <div>- Coordinate (Warrant of Trade) automation</div>
          <div>- Strategic Ploys</div>
          <div>- Firefight Ploys</div>
          <div>- Unit datasheets and trackers</div>
          <div>- Elucia Vhane (Reputation to Maintain) automation</div>
          <div>- Turning point tracker</div>
          <div>- History of events on turning points</div>
          <div>- Rejuvenat Adept (Medic!) automation and tracker</div>
          <div>- Voidmaster (Hardy) tracker and automation</div>
          <div>- Voidsman (Crewman) tracker and automation</div>
        </div>
      </div>
    )}

    <div className={`flex h-screen flex-col items-center justify-center overflow-hidden bg-black text-zinc-200 portrait:hidden ${isShaking ? "shake" : ""}`}>
      <h1 className="text-2xl tracking-[0.3em] sm:text-5xl">ZEPHYR</h1>
      <p className="mt-6 text-sm tracking-widest items-center text-zinc-500">
        Sword-Class Frigate
      </p>
    {/* temporary to watch whats currently pinned */}
    <p className="text-green-400">COGITATOR SELECTION: {pinnedId ?? "AWAITING"}</p> 

      <svg viewBox="80 -140 700 440" className="min-h-0 w-full flex-1">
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

          <WarrantBay
            x={250}
            y={70}
            usedWarrants={usedWarrants}
            locked={warrantsLocked}
            onUse={useWarrant}
            spent={false}
            pinned={pinnedId === "BRIDGE"}
            onSelect={() => setPinnedId(pinnedId === "BRIDGE" ? null : "BRIDGE")}
            WARRANT_SEALS={WARRANT_SEALS}
            />
      </svg>

    </div>
    </>
  );
}