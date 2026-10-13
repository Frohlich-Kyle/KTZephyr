import Hardpoint from "@/components/Hardpoint";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black text-zinc-200">
      <h1 className="text-5xl font-light tracking-[0.3em]">ZEPHYR</h1>
      <p className="mt-6 text-sm tracking-widest item-center text-zinc-500">
        Sword-Class Frigate
      </p>

      <svg viewBox = "0 0 1000 300">
        <Hardpoint x={620} y={180} label="Plasma Battery" art="/art/guns/plasma-battery.png" spent={false} onSelect={() => {}}/>
        <Hardpoint x={520} y={180} label="Archeotech Beam" art="/art/guns/archeotech-beam.png" spent={false} onSelect={() => {}}/>
        <Hardpoint x={420} y={180} label="Cluster Bomb" art="/art/guns/cluster-bomb.png" spent={false} onSelect={() => {}}/>
        <Hardpoint x={320} y={180} label="Guided Shell" art="/art/guns/guided-shell.png" spent={false} onSelect={() => {}}/>
        <Hardpoint x={220} y={180} label="Macrocannon" art="/art/guns/macrocannon.png" spent={false} onSelect={() => {}}/>
      </svg>
    </div>
  );
}
