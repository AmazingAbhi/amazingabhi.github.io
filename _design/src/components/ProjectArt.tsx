import type {ProjectKind} from '../data';

/**
 * Project art: an abstract figure per project type, drawn from theme tokens
 * so it re-colours with the mode switch.
 */
export function ProjectArt({kind}: {kind: ProjectKind}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 200"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      style={{display: 'block'}}>
      <g stroke="var(--color-border)" strokeWidth="1">
        {[0, 1, 2, 3, 4].map(i => (
          <line key={i} x1="0" y1={30 + i * 34} x2="360" y2={30 + i * 34} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => (
          <line key={`v${i}`} x1={20 + i * 40} y1="10" x2={20 + i * 40} y2="190" />
        ))}
      </g>

      {kind === 'options' && (
        <>
          {/* long call payoff with a strike kink */}
          <path
            d="M24 168 C 70 168, 108 164, 150 156 C 196 147, 262 108, 336 44"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M24 168 L 150 168 L 150 156"
            fill="none"
            stroke="var(--color-text-secondary)"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />
          <line
            x1="150"
            y1="24"
            x2="150"
            y2="176"
            stroke="var(--color-text-secondary)"
            strokeWidth="1"
            strokeDasharray="2 4"
            opacity="0.7"
          />
          <circle cx="150" cy="156" r="4" fill="var(--color-accent)" />
          <text
            x="158"
            y="30"
            fill="var(--color-text-primary)"
            opacity="0.6"
            style={{
              fontFamily: 'var(--font-family-code)',
              fontSize: 11,
              letterSpacing: '0.1em',
            }}>
            K
          </text>
        </>
      )}

      {kind === 'trading' && (
        <>
          {[
            [66, 104],
            [58, 92],
            [80, 118],
            [72, 112],
            [92, 132],
            [84, 126],
            [102, 148],
            [96, 138],
            [112, 158],
            [104, 152],
          ].map(([top, bottom], i) => {
            const x = 34 + i * 32;
            const up = i % 4 !== 2;
            const color = up ? 'var(--color-accent)' : 'var(--color-text-secondary)';
            return (
              <g key={i} opacity={up ? 0.9 : 0.45}>
                <line x1={x} y1={top} x2={x} y2={bottom} stroke={color} strokeWidth="1" />
                <rect
                  x={x - 5}
                  y={top + 6}
                  width="10"
                  height={bottom - top - 12}
                  rx="1"
                  fill={color}
                />
              </g>
            );
          })}
          <path
            d="M30 128 C 96 120, 150 104, 208 96 C 262 88, 304 72, 336 62"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            strokeDasharray="6 5"
            opacity="0.8"
          />
        </>
      )}

      {kind === 'ml' && (
        <>
          <path
            d="M26 44 C 76 50, 108 96, 150 122 C 194 150, 258 160, 336 164"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {[
            [26, 44],
            [78, 62],
            [128, 108],
            [182, 145],
            [242, 158],
            [336, 164],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="3.5"
              fill="var(--color-background-card)"
              stroke="var(--color-accent)"
              strokeWidth="2"
            />
          ))}
          <text
            x="26"
            y="26"
            fill="var(--color-text-primary)"
            opacity="0.6"
            style={{
              fontFamily: 'var(--font-family-code)',
              fontSize: 11,
              letterSpacing: '0.1em',
            }}>
            LOSS / EPOCH
          </text>
        </>
      )}
    </svg>
  );
}
