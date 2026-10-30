import type { Weapon } from "@/data/weapon";

type HardpointProp = {
    weapon: Weapon;
    spent: boolean;
    pinned: boolean;
    onSelect: () => void;
    onFire: () => void;
    spentRapidGunnery: boolean;
    onRapidGunnery: () => void;
    reloading: boolean;
}

export default function Hardpoint({weapon, spent, pinned, onSelect, onFire, spentRapidGunnery, onRapidGunnery, reloading}: HardpointProp){

    return(
        <g className={`group ${reloading ? "reload-shake" : ""}`}>
            <circle cx={weapon.x} cy={weapon.y} r={12} fill="transparent" onClick={onSelect} className="cursor-pointer"/>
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
                        className={`[image-rendering:pixelated] pointer-events-none ${pinned ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}                    />
                </>
            )}

            <foreignObject
                x={weapon.x - 90}
                y={weapon.y - 240}
                width={180}
                height={220}
                // checks if its pinned or not, if pinned it keeps the whole box open, if not just hover tech
                className={pinned ? "opacity-100 pointer-events-none" : "opacity-0 group-hover:opacity-100 pointer-events-none"}
            >
                {/* outer div: fills the box and pushes the panel to the bottom */}
                <div className="flex h-full flex-col justify-end">
                    {/* inner div: the cogitator window itself, hugs its content */}
                    <div className={`flex flex-col items-center gap-1 border p-2 text-center ${
                        spent
                            ? "border-red-500/60 bg-red-950/90 shadow-[0_0_12px_rgba(239,68,68,0.25)]"
                            : "border-green-500/60 bg-green-950/90 shadow-[0_0_12px_rgba(34,197,94,0.25)]"
                    }`}>
                        <img
                            src={spent ? weapon.art.replace(".png", "-spent.png") : weapon.art}
                            width={64}
                            height={64}
                            className="[image-rendering:pixelated]"
                        />
                        <div className={`w-full text-[11px] ${spent ? "text-red-400" : "text-green-400"}`}>
                            {weapon.title}
                        </div>
                        <div className={`w-full text-[16px] ${spent ? "text-red-400" : "text-green-400"}`}>
                            {weapon.name}
                        </div>
                        <div className={`w-full text-[12px] ${spent ? "text-red-400" : "text-green-400"}`}>
                            ATK · HIT · DMG
                        </div>
                        <div className={`w-full text-[12px] ${spent ? "text-red-400" : "text-green-400"}`}>
                            {weapon.atk} · {weapon.hit} · {weapon.dmg}
                        </div>
                        <div className={`w-full text-[9px] ${spent ? "text-red-400" : "text-green-400"}`}>
                            {weapon.keywords.join(", ")}
                        </div>
                    </div>
                </div>
            </foreignObject>

            {pinned && spent && !spentRapidGunnery &&(
            <foreignObject
                x={weapon.x - 60}
                y={weapon.y + 30}
                width={120}
                height={60}
                className="pointer-events-auto"
            >
                <div className="flex flex-col items-center border border-green-500/60 bg-green-950/90 p-2">
                    <button
                        onClick={onRapidGunnery}
                        className="w-full border border-red-500/70 px-2 py-1 text-[12px] text-red-400 hover:bg-red-500/20"
                    >
                        RELOAD
                    </button>
                </div>
            </foreignObject>
            )}

            {pinned && !spent && (
            <foreignObject
                x={weapon.x - 60}
                y={weapon.y + 30}
                width={120}
                height={60}
                className="pointer-events-auto"
            >
                <div className="flex flex-col items-center border border-green-500/60 bg-green-950/90 p-2">
                    <button
                        onClick={onFire}
                        className="w-full border border-red-500/70 px-2 py-1 text-[12px] text-red-400 hover:bg-red-500/20"
                    >
                        FIRE
                    </button>
                </div>
            </foreignObject>
            )}
        </g>
    );
}
