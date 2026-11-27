/**
 * Decorative market art for the hero. Purely illustrative: no live data,
 * no performance claims — a volatility-smile wireframe and a price series.
 */
export function HeroArt() {
  const bars = [
    [58, 96],
    [74, 118],
    [52, 84],
    [86, 132],
    [70, 104],
    [96, 146],
    [82, 126],
    [104, 158],
    [92, 138],
    [116, 172],
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 380"
      width="100%"
      height="100%"
      style={{display: 'block'}}
      preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor="var(--color-accent)"
            stopOpacity="0.28"
          />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* grid */}
      <g stroke="var(--color-border)" strokeWidth="1" opacity="0.9">
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
          <line
            key={`h${i}`}
            x1="0"
            y1={32 + i * 44}
            x2="520"
            y2={32 + i * 44}
          />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => (
          <line
            key={`v${i}`}
            x1={i * 47}
            y1="24"
            x2={i * 47}
            y2="356"
          />
        ))}
      </g>

      {/* price series */}
      <path
        d="M0 300 C 60 292, 90 262, 132 268 C 176 274, 190 226, 232 218 C 268 211, 286 246, 320 224 C 356 201, 372 168, 410 160 C 448 152, 480 128, 520 118 L520 380 L0 380 Z"
        fill="url(#heroFill)"
      />
      <path
        d="M0 300 C 60 292, 90 262, 132 268 C 176 274, 190 226, 232 218 C 268 211, 286 246, 320 224 C 356 201, 372 168, 410 160 C 448 152, 480 128, 520 118"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* volatility smile */}
      <path
        d="M28 132 C 96 92, 152 76, 210 84 C 268 92, 322 118, 392 166 C 430 192, 470 208, 500 214"
        fill="none"
        stroke="var(--color-text-secondary)"
        strokeWidth="1.5"
        strokeDasharray="5 6"
        opacity="0.75"
      />

      {/* candlesticks */}
      <g>
        {bars.map(([top, bottom], i) => {
          const x = 44 + i * 46;
          const isUp = i % 3 !== 0;
          const color = isUp ? 'var(--color-accent)' : 'var(--color-text-secondary)';
          const bodyTop = top + 10;
          const bodyBottom = bottom - 6;
          return (
            <g key={i} opacity={isUp ? 0.85 : 0.5}>
              <line
                x1={x}
                y1={top}
                x2={x}
                y2={bottom}
                stroke={color}
                strokeWidth="1"
              />
              <rect
                x={x - 6}
                y={bodyTop}
                width="12"
                height={Math.max(bodyBottom - bodyTop, 6)}
                rx="1.5"
                fill={color}
              />
            </g>
          );
        })}
      </g>

      {/* labels */}
      <g
        fill="var(--color-text-primary)"
        opacity="0.62"
        style={{
          fontFamily: 'var(--font-family-code)',
          fontSize: 11,
          letterSpacing: '0.12em',
        }}>
        <text x="24" y="20">
          IV SURFACE
        </text>
        <text x="352" y="20">
          SPOT / GAMMA
        </text>
        <text x="24" y="372">
          GREEKS · VOL · EXECUTION
        </text>
      </g>
      <circle cx="410" cy="160" r="4" fill="var(--color-background-body)" stroke="var(--color-accent)" strokeWidth="2" />
    </svg>
  );
}
