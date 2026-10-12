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

            {spent ? (
                <image
                    href = "/art/hardpoints/hardpointSPENT.png"
                    x = {x - 28}
                    y = {y - 28}
                    width = {56}
                    height = {56}
                    className = "[image-rendering:pixelated] pointer-events-none"
                />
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
                className={`[image-rendering:pixelated] opacity-0 group-hover:opacity-100 pointer-events-none ${spent ? "grayscale brightness-75" : ""}`}            />
            <text
                x = {x + 10}
                y = {y - 55}
                textAnchor="middle"
                className = {`text-[14px] opacity-0 group-hover:opacity-100 pointer-events-none ${spent ? "fill-red-400" : "fill-green-400"}`}
            >
                {label}
            </text>
        </g>
    );
}
