import type { Weapon } from "@/data/weapon";

type HardpointProp = {
    weapon: Weapon;
    spent: boolean;
    onSelect: () => void;
}

export default function Hardpoint({weapon, spent, onSelect}: HardpointProp){

    return(
        <g className="group">
            <circle cx={weapon.x} cy={weapon.y} r={12} fill="transparent" />
            {/* spent is the boolean that lets the hardpoint know if has been shot yet or not */}
            {/* if it has been shot, we use a different hardpoint entirely from now on to prevent hovering feedback */}
            {spent ? (
                <image
                    href = "/art/hardpoints/hardpointSPENT.png"
                    x = {weapon.x - 28}
                    y = {weapon.y - 28}
                    width = {56}
                    height = {56}
                    className = "[image-rendering:pixelated] pointer-events-none"
                />
            ) 
            :(
                <>
                    <image
                        href = "/art/hardpoints/hardpointOFF.png"
                        x = {weapon.x - 28}
                        y = {weapon.y - 28}
                        width = {56}
                        height = {56}
                        className = "[image-rendering:pixelated] opacity-100 group-hover:opacity-0 pointer-events-none"
                    />
                    <image
                        href = "/art/hardpoints/hardpointON.png"
                        x = {weapon.x - 28}
                        y = {weapon.y - 28}
                        width = {56}
                        height = {56}
                        className = "[image-rendering:pixelated] opacity-0 group-hover:opacity-100 pointer-events-none"
                    />
                </>
            )}

            <foreignObject
                x={weapon.x - 90}
                y={weapon.y - 240}
                width={180}
                height={220}
                className="opacity-0 group-hover:opacity-100 pointer-events-none"
            >
                <div className="flex h-full flex-col items-center justify-end text-center">
                    <img
                        src={weapon.art}
                        width={64}
                        height={64}
                        className={`[image-rendering:pixelated] ${spent ? "grayscale brightness-75" : ""}`}
                    />
                    <div className={`w-full text-[11px] ${spent ? "text-red-400" : "text-green-400"}`}>
                        {weapon.title}
                    </div>
                    <div className={`w-full text-[16px] ${spent ? "text-red-400" : "text-green-400"}`}>
                        {weapon.name}
                    </div>
                    <div className="w-full text-[12px] text-green-400">
                        ATK · HIT · DMG
                    </div>
                    <div className="w-full text-[12px] text-green-400">
                        A{weapon.atk} · {weapon.hit} · { weapon.dmg}
                    </div>
                    <div className="w-full text-[10px] text-green-500/70">
                        {weapon.keywords.join(", ")}
                    </div>
                </div>
            </foreignObject>
        </g>
    );
}
