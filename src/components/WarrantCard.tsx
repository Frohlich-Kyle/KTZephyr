import { warrantsOfTrade } from "@/data/warrantoftrade";

type WarrantBayProp = {
    x: number;
    y: number;
    usedWarrants: string[];
    locked: boolean;
    onUse: (id: string) => void;
    spent: boolean;
    pinned: boolean;
    onSelect: () => void;  
}

// The bridge hardpoint. One dot on the hull; hovering it opens a panel
// showing all seven warrants (name + art only).
export default function WarrantBay({x, y, usedWarrants, spent, pinned, onSelect}: WarrantBayProp){

    return(
        <g className="group">
            <circle cx={x} cy={y} r={12} fill="transparent" onClick={onSelect} className="cursor-pointer" />

            <image
                href="/art/hardpoints/hardpointOFF.png"
                x={x - 28}
                y={y - 28}
                width={56}
                height={56}
                className="[image-rendering:pixelated] opacity-100 group-hover:opacity-0 pointer-events-none"
            />
            <image
                href="/art/hardpoints/hardpointON.png"
                x={x - 28}
                y={y - 28}
                width={56}
                height={56}
                className="[image-rendering:pixelated] opacity-0 group-hover:opacity-100 pointer-events-none"
            />

            <foreignObject
                x={x - 150}
                y={y - 160}
                width={300}
                height={145}
                className={pinned ? "opacity-100 pointer-events-auto" : "opacity-0 group-hover:opacity-100 pointer-events-none"}>
                <div className="flex flex-wrap justify-center gap-2 border border-green-500/60 bg-green-950/90 p-2">
                    {warrantsOfTrade.map((wt) => (
                        <div key={wt.id} className="flex w-[64px] flex-col items-center">
                            <img
                                src={wt.art}
                                width={48}
                                height={48}
                                className={`[image-rendering:pixelated] ${usedWarrants.includes(wt.id) ? "grayscale brightness-75" : ""}`}
                            />
                            <div className="text-center text-[9px] leading-tight text-green-400">
                                {wt.name}
                            </div>
                        </div>
                    ))}
                </div>
            </foreignObject>
        </g>
    );
}
