import React from "react";

interface StrategyDiagramProps {
  diagramKey: string;
  compact?: boolean;
}

/**
 * Light institutional architectural chart diagrams illustrating EKnowFX's four
 * core frameworks (Zoning, Smart Money Concepts, Trend Analysis, Price Action).
 */
export function StrategyDiagram({ diagramKey, compact = false }: StrategyDiagramProps) {
  const heightClass = compact ? "h-40" : "h-60 sm:h-72";

  return (
    <div className={`relative w-full overflow-hidden rounded-lg border border-slate-200 bg-[#F8FAFF] ${heightClass}`}>
      <svg
        viewBox="0 0 420 200"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        role="img"
        aria-label={`Illustrative diagram for ${diagramKey} framework`}
      >
        {[40, 80, 120, 160].map((y) => (
          <line key={y} x1="0" y1={y} x2="420" y2={y} stroke="rgba(58,67,146,0.08)" strokeDasharray="3 4" />
        ))}
        {[84, 168, 252, 336].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="rgba(58,67,146,0.06)" />
        ))}

        {diagramKey === "zoning" && (
          <g>
            <rect x="20" y="24" width="380" height="28" fill="rgba(220,38,38,0.09)" stroke="rgba(220,38,38,0.45)" />
            <text x="28" y="41" fill="#B91C1C" fontSize="9.5" fontFamily="monospace" fontWeight="700">HTF SUPPLY ZONE</text>
            <rect x="20" y="146" width="380" height="30" fill="rgba(58,67,146,0.12)" stroke="rgba(58,67,146,0.5)" />
            <text x="28" y="165" fill="#2B3375" fontSize="9.5" fontFamily="monospace" fontWeight="700">HTF DEMAND / REACTION ZONE</text>
            <polyline
              points="26,158 76,60 124,112 162,46 218,154 248,162 308,82 346,104 390,44"
              fill="none"
              stroke="#3A4392"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="248" cy="162" r="5" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="258" y="168" fill="#047857" fontSize="9" fontFamily="monospace" fontWeight="700">CONFIRMED REACTION</text>
          </g>
        )}

        {diagramKey === "smc" && (
          <g>
            <line x1="28" y1="146" x2="215" y2="146" stroke="#DC2626" strokeDasharray="4 3" strokeWidth="1.4" />
            <text x="32" y="139" fill="#B91C1C" fontSize="9" fontFamily="monospace" fontWeight="700">SELL-SIDE LIQUIDITY (EQ LOWS)</text>
            <rect x="172" y="156" width="142" height="24" fill="rgba(58,67,146,0.13)" stroke="#3A4392" />
            <text x="180" y="172" fill="#2B3375" fontSize="8.5" fontFamily="monospace" fontWeight="700">DISCOUNT ORDER BLOCK</text>
            <rect x="225" y="106" width="110" height="20" fill="rgba(181,133,42,0.14)" stroke="rgba(181,133,42,0.6)" strokeDasharray="2 2" />
            <text x="232" y="119" fill="#926619" fontSize="8.5" fontFamily="monospace" fontWeight="700">FAIR VALUE GAP</text>
            <line x1="138" y1="86" x2="368" y2="86" stroke="#059669" strokeDasharray="4 3" strokeWidth="1.3" />
            <text x="292" y="80" fill="#047857" fontSize="9" fontFamily="monospace" fontWeight="700">CHoCH / MSS</text>
            <polyline
              points="28,96 70,145 106,108 142,145 186,168 232,74 268,158 320,76 386,34"
              fill="none"
              stroke="#0F172A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="186" cy="168" r="4.5" fill="#DC2626" />
            <circle cx="268" cy="158" r="4.5" fill="#059669" />
          </g>
        )}

        {diagramKey === "trend" && (
          <g>
            <polygon points="24,132 396,24 396,86 24,186" fill="rgba(58,67,146,0.09)" />
            <line x1="24" y1="132" x2="396" y2="24" stroke="#3A4392" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="24" y1="186" x2="396" y2="86" stroke="#3A4392" strokeWidth="1.8" />
            <polyline
              points="32,174 96,122 134,154 206,92 246,124 316,60 350,92 392,42"
              fill="none"
              stroke="#059669"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {[
              { x: 96, y: 112, label: "HH" },
              { x: 134, y: 168, label: "HL" },
              { x: 206, y: 82, label: "HH" },
              { x: 246, y: 138, label: "HL" },
              { x: 316, y: 50, label: "HH" },
            ].map((pt, i) => (
              <text key={i} x={pt.x - 8} y={pt.y} fill="#2B3375" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                {pt.label}
              </text>
            ))}
          </g>
        )}

        {diagramKey === "price-action" && (
          <g>
            <rect x="20" y="96" width="380" height="20" fill="rgba(58,67,146,0.11)" stroke="rgba(58,67,146,0.45)" />
            <text x="28" y="109" fill="#2B3375" fontSize="8.8" fontFamily="monospace" fontWeight="700">KEY LEVEL — RESISTANCE FLIPPED TO SUPPORT</text>
            <polyline
              points="26,158 76,102 114,148 164,102 198,136 244,58 278,104 336,48 390,32"
              fill="none"
              stroke="#0F172A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="244" cy="58" r="4" fill="#3A4392" />
            <text x="220" y="48" fill="#3A4392" fontSize="8.5" fontFamily="monospace" fontWeight="700">BREAKOUT</text>
            <circle cx="278" cy="104" r="5" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="288" y="129" fill="#047857" fontSize="9" fontFamily="monospace" fontWeight="700">RETEST CONFIRMATION</text>
          </g>
        )}

        {!["zoning", "smc", "trend", "price-action"].includes(diagramKey) && (
          <polyline
            points="24,156 100,118 168,136 254,78 318,98 396,42"
            fill="none"
            stroke="#3A4392"
            strokeWidth="2.2"
          />
        )}
      </svg>
      <span className="pointer-events-none absolute right-2.5 bottom-2 rounded bg-white/90 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-slate-500 border border-slate-200/80">
        Illustrative
      </span>
    </div>
  );
}
