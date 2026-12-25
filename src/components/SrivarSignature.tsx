interface SrivarSignatureProps {
  className?: string;
  color?: string;
  accentColor?: string;
  animated?: boolean;
  strokeWidth?: number;
}

/**
 * Bespoke stylized vector autograph evoking an effortless, celebrity-style
 * handwritten signature — NOT a literal blocky scan:
 *  - Sweeping capital "S"
 *  - Subtle, slanted fluid cursive hint through "rivar"
 *  - Taller, confident capital "R"
 *  - Swift trailing "eddy / y" tail
 *  - Crisp upward left -> right underline
 *  - Cute small dot over the "i" popping in last
 *
 * Because it is pure vector SVG, the opening animation draws every curve
 * in fast real-time pen motion via stroke-dashoffset.
 */
export function SrivarSignature({
  className = '',
  color = '#DAC18A',
  accentColor,
  animated = false,
  strokeWidth = 2.6,
}: SrivarSignatureProps) {
  const dotColor = accentColor ?? color;

  return (
    <svg
      viewBox="0 0 360 110"
      fill="none"
      className={`srivar-sig ${animated ? 'srivar-sig--animated' : ''} ${className}`}
      role="img"
      aria-label="Stylized Srivar Reddy signature"
    >
      {/* 1. Primary continuous stroke: sweeping S -> fluid cursive 'rivar' -> tall R -> swift 'y' flick */}
      <path
        className="sig-stroke-main"
        d="M 28 74
           C 16 74, 18 52, 46 43
           C 68 36, 86 24, 72 20
           C 56 16, 36 32, 48 48
           C 58 61, 78 65, 62 75
           C 48 84, 34 80, 44 68
           C 54 57, 74 52, 82 61
           C 87 67, 94 55, 100 60
           C 104 64, 111 52, 116 58
           C 120 63, 128 50, 134 55
           C 140 60, 152 46, 160 51
           C 166 55, 174 34, 180 20
           C 185 8, 182 54, 176 74
           C 172 86, 184 28, 210 19
           C 232 11, 244 26, 226 39
           C 210 50, 190 49, 194 43
           C 198 37, 216 48, 224 56
           C 232 63, 244 46, 250 51
           C 254 54, 260 44, 264 50
           C 268 55, 280 28, 285 30
           C 289 32, 278 52, 284 53
           C 290 54, 302 36, 306 42
           C 309 47, 316 39, 319 46
           C 323 55, 317 70, 308 75
           C 298 81, 316 54, 336 39"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1000}
      />

      {/* 2. Sleek upward left -> right underline sweeping under the whole sign */}
      <path
        className="sig-stroke-line"
        d="M 86 92 C 154 81, 232 68, 326 52"
        stroke={color}
        strokeWidth={Math.max(1.9, strokeWidth * 0.82)}
        strokeLinecap="round"
        pathLength={400}
      />

      {/* 3. Cute crisp dot above the 'i' — pops in right at the end */}
      <circle
        className="sig-stroke-dot"
        cx="95"
        cy="39"
        r={Math.max(2.3, strokeWidth * 1.02)}
        fill={dotColor}
      />
    </svg>
  );
}
