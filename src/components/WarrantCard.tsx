import { useState } from "react";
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
    WARRANT_SEALS: number;  
}

// The bridge hardpoint. One dot on the hull; hovering it opens a panel
// showing all seven warrants (name + art only).
export default function WarrantBay({x, y, usedWarrants, locked, onUse, spent, pinned, onSelect, WARRANT_SEALS}: WarrantBayProp){

    
    const [pinnedWarrantId, setPinnedWarrantId] = useState<string | null>(null);
    const [hoveredWarrantId, setHoveredWarrantId] = useState<string | null>(null);
    const activeWarrantId = pinned ? pinnedWarrantId : null;
    const shownId = hoveredWarrantId ?? activeWarrantId;
    const shown = warrantsOfTrade.find((w) => w.id === shownId);
    const pinnedUnavailable = pinnedWarrantId === null || usedWarrants.includes(pinnedWarrantId) || locked;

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

            {pinned && activeWarrantId && !pinnedUnavailable && (
            <foreignObject
                x={x - 60}
                y={y + 18}
                width={120}
                height={60}
                className="pointer-events-auto"
            >
                <div className="flex flex-col items-center border border-green-500/60 bg-green-950/90 p-2">
                <button
                    onClick={() => onUse(activeWarrantId)}
                    className="mt-1 w-full border border-green-400/70 text-[9px] text-green-300 hover:bg-green-500/20"
                >
                    USE
                </button>
                </div>
            </foreignObject>

            )}
            <foreignObject
                x={x - 150}
                y={y - 198}
                width={300}
                height={188}
                className={pinned ? "opacity-100 pointer-events-auto" : "opacity-0 group-hover:opacity-100 pointer-events-none"}>
                <div className="flex flex-wrap justify-center gap-2 border border-green-500/60 bg-green-950/90 p-2">

                    {warrantsOfTrade.map((wt) => {
                        const unavailable = usedWarrants.includes(wt.id) || locked;
                        const selected = activeWarrantId === wt.id;

                        return (
                            <div
                                key={wt.id}
                                onClick={() => setPinnedWarrantId(selected ? null : wt.id)}
                                onMouseEnter={() => setHoveredWarrantId(wt.id)}
                                onMouseLeave={() => setHoveredWarrantId(null)}
                                className={`flex w-[64px] cursor-pointer flex-col items-center border p-1 ${
                                    selected ? "border-green-400" : "border-transparent"
                                } ${unavailable ? "bg-red-950/70" : ""}`}
                            >
                                <img
                                    src={unavailable ? wt.art.replace(".png", "-spent.png") : wt.art}
                                    width={48}
                                    height={48}
                                    className="[image-rendering:pixelated]"
                                />
                                <div className={`text-center text-[9px] leading-tight ${
                                    unavailable ? "text-red-400/60" : "text-green-400"
                                }`}>
                                    {wt.name}
                                </div>
                            </div>
                        );
                        
                    })}
                    <div className="text-[10px] text-green-400">
                        Warrant uses remaining: {WARRANT_SEALS - usedWarrants.length}
                    </div>
                </div>

            </foreignObject>

            {pinned && shown && (
                <foreignObject
                    x={x + 160}
                    y={y - 180}
                    width={240}
                    height={160}
                    className="pointer-events-none"
                >
                    <div className="flex h-full flex-col gap-1 border border-green-500/60 bg-green-950/90 p-2">
                        <div className="flex items-center justify-center gap-2">
                            <img src={shown.art} width={80} height={80} className="[image-rendering:pixelated]" />
                            <div className="text-[12px] text-green-400">
                                {shown.name}
                            </div>
                        </div>
                        <div className="text-[8px] uppercase text-center justify-center tracking-widest text-green-500/70">
                            When: {shown.when}
                        </div>
                        <div className="text-[9px] text-center justify-center leading-snug text-green-300">
                            Effect: {shown.effect}
                        </div>
                    </div>
                </foreignObject>
            )}

        </g>
    );
}
