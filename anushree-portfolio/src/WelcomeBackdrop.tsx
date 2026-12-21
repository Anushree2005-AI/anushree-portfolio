const CENTER = 450;
const TICKS = Array.from({ length: 84 }, (_, index) => {
  const angle = (index / 84) * Math.PI * 2;
  const major = index % 7 === 0;
  const inner = major ? 408 : 426;

  return {
    major,
    x1: CENTER + Math.cos(angle) * inner,
    y1: CENTER + Math.sin(angle) * inner,
    x2: CENTER + Math.cos(angle) * 442,
    y2: CENTER + Math.sin(angle) * 442,
  };
});

const NODES = [
  { cx: 838, cy: 360, r: 3.4, fill: '#c0392b' },
  { cx: 806, cy: 576, r: 2.6, fill: '#3f7d5a' },
  { cx: 92, cy: 318, r: 2.8, fill: '#c99a5b' },
  { cx: 118, cy: 612, r: 3.2, fill: '#4d7d82' },
  { cx: 690, cy: 146, r: 2.4, fill: '#3f7d5a' },
  { cx: 208, cy: 158, r: 2.2, fill: '#c0392b' },
  { cx: 380, cy: 828, r: 2.6, fill: '#c99a5b' },
  { cx: 760, cy: 790, r: 2.2, fill: '#4d7d82' },
];

export default function WelcomeBackdrop() {
  return (
    <div className="welcome-backdrop" aria-hidden="true">
      <svg
        className="welcome-backdrop-map"
        viewBox="0 0 900 900"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="welcome-core-fade">
            <stop offset="0" stopColor="#f4f0e6" stopOpacity="0.92" />
            <stop offset="0.55" stopColor="#f4f0e6" stopOpacity="0.58" />
            <stop offset="1" stopColor="#f4f0e6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="welcome-ring-red" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#c0392b" stopOpacity="0.85" />
            <stop offset="1" stopColor="#c0392b" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="welcome-ring-green" x1="1" y1="0" x2="0" y2="1">
            <stop stopColor="#3f7d5a" stopOpacity="0.8" />
            <stop offset="1" stopColor="#3f7d5a" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        <g className="welcome-backdrop-ticks">
          {TICKS.map((tick, index) => (
            <line
              key={index}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={tick.major ? 'rgba(32, 37, 30, 0.2)' : 'rgba(32, 37, 30, 0.08)'}
              strokeWidth={tick.major ? 1.2 : 0.8}
            />
          ))}
        </g>

        <g className="welcome-backdrop-ring welcome-backdrop-ring-a">
          <ellipse
            cx={CENTER}
            cy={CENTER}
            rx={408}
            ry={292}
            stroke="url(#welcome-ring-red)"
            strokeWidth="1.4"
            strokeDasharray="2 10"
            transform={`rotate(-18 ${CENTER} ${CENTER})`}
          />
          <ellipse
            cx={CENTER}
            cy={CENTER}
            rx={382}
            ry={270}
            stroke="rgba(192, 57, 43, 0.16)"
            strokeWidth="0.8"
            transform={`rotate(-18 ${CENTER} ${CENTER})`}
          />
          <circle cx={CENTER + 368} cy={CENTER - 118} r="3" fill="#c0392b" opacity="0.75" />
          <circle cx={CENTER - 352} cy={CENTER + 106} r="2.2" fill="#c99a5b" opacity="0.6" />
        </g>

        <g className="welcome-backdrop-ring welcome-backdrop-ring-b">
          <ellipse
            cx={CENTER}
            cy={CENTER}
            rx={318}
            ry={412}
            stroke="url(#welcome-ring-green)"
            strokeWidth="1.3"
            strokeDasharray="1 12"
            transform={`rotate(26 ${CENTER} ${CENTER})`}
          />
          <circle cx={CENTER - 300} cy={CENTER - 214} r="2.8" fill="#3f7d5a" opacity="0.75" />
          <circle cx={CENTER + 286} cy={CENTER + 236} r="2.2" fill="#4d7d82" opacity="0.6" />
        </g>

        <g className="welcome-backdrop-ring welcome-backdrop-ring-c">
          <circle
            cx={CENTER}
            cy={CENTER}
            r={354}
            stroke="rgba(168, 137, 92, 0.22)"
            strokeWidth="1"
            strokeDasharray="1 15"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={330}
            stroke="rgba(32, 37, 30, 0.08)"
            strokeWidth="0.8"
          />
          <path
            d={`M ${CENTER - 430} ${CENTER} H ${CENTER + 430}`}
            stroke="rgba(32, 37, 30, 0.07)"
            strokeWidth="1"
          />
          <path
            d={`M ${CENTER} ${CENTER - 430} V ${CENTER + 430}`}
            stroke="rgba(32, 37, 30, 0.07)"
            strokeWidth="1"
          />
        </g>

        <circle cx={CENTER} cy={CENTER} r={318} fill="url(#welcome-core-fade)" />

        <g className="welcome-backdrop-nodes">
          {NODES.map((node, index) => (
            <circle
              key={index}
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill={node.fill}
              opacity="0.7"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
