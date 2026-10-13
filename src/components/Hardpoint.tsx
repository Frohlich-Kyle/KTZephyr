type HardpointProp = {

    x: number;
    y: number;
    label: string;
    art: string;
    spent: boolean
    onSelect: () => void;
}

export default function Hardpoint({x, y, label, art, spent}: HardpointProp){

    return(
        <g className="group">
            <circle cx={x} cy={y} r={12} fill="transparent" />
            {/* spent is the boolean that lets the hardpoint know if has been shot yet or not */}
            {/* if it has been shot, we use a different hardpoint entirely from now on to prevent hovering feedback */}
            {spent ? (
                <foreignObject
                    x={x - 90}
                    y={y - 240}
                    width={180}
                    height={220}
                    className="opacity-0 group-hover:opacity-100 pointer-events-none"
                >
                    <div className="flex flex-col items-center text-center">
                        <img src={art} width={64} height={64} className="[image-rendering:pixelated]" />
                        <div className="text-[14px] text-green-400">{label}</div>
                        <div className="text-[12px] text-green-400">A5 · 4+ · 4/5</div>
                        <div className="text-[10px] text-green-500/70">Heavy, Silent, Saturate</div>
                    </div>
                </foreignObject>

            ) 
            :(
                <>
                    <image
                        href = "/art/hardpoints/hardpointOFF.png"
                        x = {x - 28}
                        y = {y - 28}
                        width = {56}
                        height = {56}
                        className = "[image-rendering:pixelated] opacity-100 group-hover:opacity-0 pointer-events-none"
                    />
                    <image
                        href = "/art/hardpoints/hardpointON.png"
                        x = {x - 28}
                        y = {y - 28}
                        width = {56}
                        height = {56}
                        className = "[image-rendering:pixelated] opacity-0 group-hover:opacity-100 pointer-events-none"
                    />
                </>
            )}

            <image
                href = {art}
                x = {x - 25}
                y = {y - 75}
                width = {64}
                height = {64}
                // displays the art for the gun based on whats passed in
                className={`[image-rendering:pixelated] opacity-0 group-hover:opacity-100 pointer-events-none ${spent ? "grayscale brightness-75" : ""}`}            />
            <text
                x = {x + 10}
                y = {y - 55}
                textAnchor="middle"
                // displays the text name for the gun and is either green if not spent or red if spent
                className = {`text-[14px] opacity-0 group-hover:opacity-100 pointer-events-none ${spent ? "fill-red-400" : "fill-green-400"}`}
            >
                {label}
            </text>
        </g>
    );
}
