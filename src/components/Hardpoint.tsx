type HardpointProp = {

    x: number;
    y: number;
    label: string;
    onSelect: () => void;
}

export default function Hardpoint({x, y}: HardpointProp){

    return(
        <g className="group">
            <circle cx={x} cy={y} r={12} fill="transparent" />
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
        </g>
    );
}