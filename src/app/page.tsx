import Hardpoint from "@/components/Hardpoint";
import { weapons } from "@/data/weapon";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black text-zinc-200">
      <h1 className="text-5xl font-light tracking-[0.3em]">ZEPHYR</h1>
      <p className="mt-6 text-sm tracking-widest item-center text-zinc-500">
        Sword-Class Frigate
      </p>

      <svg viewBox = "120 -80 600 300" className="w-full max-w-5xl">
          {weapons.map((w) => (
            <Hardpoint key={w.id} weapon={w} spent={false} onSelect={() => {}} />
        ))}
      </svg>
    </div>
  );
}
