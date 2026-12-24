interface MapLabel {
  name: string;
  dotX: number;
  dotY: number;
  labelX: number;
  labelY: number;
  width: number;
}

const mapLocations: MapLabel[] = [
  { name: "Bikaner", dotX: 98, dotY: 224, labelX: 30, labelY: 204, width: 58 },
  { name: "Delhi", dotX: 186, dotY: 210, labelX: 200, labelY: 182, width: 46 },
  { name: "Lucknow", dotX: 266, dotY: 244, labelX: 230, labelY: 210, width: 64 },
  { name: "Kanpur", dotX: 254, dotY: 260, labelX: 230, labelY: 266, width: 56 },
  { name: "Patna", dotX: 356, dotY: 274, labelX: 332, labelY: 240, width: 50 },
  { name: "Bihar", dotX: 368, dotY: 292, labelX: 382, labelY: 336, width: 48 },
  { name: "Ahmedabad", dotX: 74, dotY: 342, labelX: 2, labelY: 270, width: 82 },
  { name: "Gujarat", dotX: 54, dotY: 356, labelX: 8, labelY: 308, width: 58 },
  { name: "Vapi", dotX: 100, dotY: 396, labelX: 28, labelY: 362, width: 44 },
  { name: "Indore", dotX: 162, dotY: 334, labelX: 220, labelY: 422, width: 52 },
  { name: "Odisha", dotX: 338, dotY: 404, labelX: 374, labelY: 370, width: 54 },
  { name: "Nagpur", dotX: 242, dotY: 396, labelX: 270, labelY: 392, width: 58 },
  { name: "Maharashtra", dotX: 164, dotY: 424, labelX: 20, labelY: 404, width: 86 },
  { name: "Mumbai", dotX: 106, dotY: 432, labelX: 36, labelY: 442, width: 60 },
  { name: "Pune", dotX: 126, dotY: 446, labelX: 58, labelY: 472, width: 46 },
  { name: "Hyderabad", dotX: 222, dotY: 466, labelX: 248, labelY: 480, width: 76 },
  { name: "Vijaynagaram", dotX: 298, dotY: 454, labelX: 248, labelY: 506, width: 92 },
  { name: "Andhra Pradesh", dotX: 238, dotY: 518, labelX: 244, labelY: 534, width: 104 },
  { name: "Goa", dotX: 122, dotY: 512, labelX: 64, labelY: 504, width: 42 },
  { name: "Karnataka", dotX: 162, dotY: 522, labelX: 62, labelY: 536, width: 72 },
  { name: "Bengaluru", dotX: 196, dotY: 566, labelX: 90, labelY: 572, width: 72 },
  { name: "Tamilnadu", dotX: 214, dotY: 604, labelX: 234, labelY: 580, width: 72 },
];

const extraDots = [
  { x: 148, y: 156 },
  { x: 170, y: 178 },
  { x: 215, y: 206 },
  { x: 210, y: 246 },
  { x: 136, y: 266 },
  { x: 144, y: 318 },
  { x: 205, y: 312 },
  { x: 306, y: 310 },
  { x: 408, y: 312 },
  { x: 142, y: 406 },
  { x: 186, y: 416 },
  { x: 204, y: 444 },
  { x: 174, y: 492 },
  { x: 256, y: 470 },
  { x: 186, y: 536 },
  { x: 166, y: 610 },
  { x: 214, y: 632 },
  { x: 495, y: 265 },
];

export default function IndiaPresenceMap() {
  return (
    <div className="relative w-full max-w-[440px] mx-auto select-none">
      <div className="relative w-full aspect-[612/696]">
        <img
          src="/india-map.svg"
          alt="Pan India Multi Sector Presence Map"
          className="w-full h-full object-contain block"
        />

        {/* Overlay SVG matching exact 0 0 612 696 viewBox */}
        <svg
          viewBox="0 0 612 696"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {/* Decorative presence dots */}
          {extraDots.map((dot, idx) => (
            <circle
              key={`extra-${idx}`}
              cx={dot.x}
              cy={dot.y}
              r="4.2"
              fill="#ffffff"
              fillOpacity="0.88"
            />
          ))}

          {/* Labeled location dots */}
          {mapLocations.map((loc) => (
            <g key={loc.name}>
              <circle
                cx={loc.dotX}
                cy={loc.dotY}
                r="5.5"
                fill="#ffffff"
                stroke="#2c7c8f"
                strokeWidth="1.5"
              />
              <rect
                x={loc.labelX}
                y={loc.labelY}
                width={loc.width}
                height="20"
                rx="4"
                fill="#ffffff"
                fillOpacity="0.88"
              />
              <text
                x={loc.labelX + loc.width / 2}
                y={loc.labelY + 13.5}
                textAnchor="middle"
                fill="#1f2937"
                fontSize="11.5"
                fontWeight="500"
                fontFamily="Arial, Helvetica, sans-serif"
              >
                {loc.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
