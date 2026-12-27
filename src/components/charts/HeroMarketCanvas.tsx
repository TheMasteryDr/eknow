"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface Candle {
  x: number;
  open: number;
  close: number;
  high: number;
  low: number;
}

interface ChartScenario {
  symbol: string;
  timeframe: string;
  framework: string;
  structureLabel: string;
  zoneLabel: string;
  rrLabel: string;
  candles: Candle[];
  zoneY: number;
  zoneH: number;
  bosY: number;
  bosX1: number;
  bosX2: number;
  priceLabels: string[];
}

const SCENARIOS: Record<string, ChartScenario> = {
  XAUUSD: {
    symbol: "XAUUSD",
    timeframe: "H4 STUDY",
    framework: "Zoning + Liquidity Sweep",
    structureLabel: "BOS — Bullish Shift",
    zoneLabel: "H4 Structural Demand Band",
    rrLabel: "Illustrative Invalidation Model",
    zoneY: 166,
    zoneH: 30,
    bosY: 102,
    bosX1: 118,
    bosX2: 332,
    priceLabels: ["High Ref", "BOS Level", "Equilibrium", "Demand Zone", "Invalidation"],
    candles: [
      { x: 26, open: 170, close: 152, high: 146, low: 178 },
      { x: 48, open: 152, close: 132, high: 126, low: 158 },
      { x: 70, open: 132, close: 116, high: 108, low: 138 },
      { x: 92, open: 116, close: 106, high: 100, low: 122 },
      { x: 114, open: 106, close: 124, high: 102, low: 130 },
      { x: 136, open: 124, close: 142, high: 120, low: 148 },
      { x: 158, open: 142, close: 156, high: 138, low: 162 },
      { x: 180, open: 156, close: 174, high: 150, low: 182 },
      { x: 202, open: 174, close: 186, high: 169, low: 194 },
      { x: 224, open: 186, close: 164, high: 158, low: 198 },
      { x: 246, open: 164, close: 148, high: 142, low: 169 },
      { x: 268, open: 148, close: 130, high: 124, low: 154 },
      { x: 290, open: 130, close: 114, high: 106, low: 136 },
      { x: 312, open: 114, close: 94, high: 86, low: 118 },
      { x: 334, open: 94, close: 76, high: 68, low: 98 },
      { x: 356, open: 76, close: 62, high: 52, low: 82 },
    ],
  },
  EURUSD: {
    symbol: "EURUSD",
    timeframe: "H1 STUDY",
    framework: "Breakout & Retest",
    structureLabel: "Clean Body Break",
    zoneLabel: "Flipped Support Zone",
    rrLabel: "Structured Risk Framework",
    zoneY: 136,
    zoneH: 24,
    bosY: 136,
    bosX1: 30,
    bosX2: 240,
    priceLabels: ["Target Zone", "Expansion", "Flip Level", "Prior Range", "Stop Anchor"],
    candles: [
      { x: 26, open: 182, close: 168, high: 160, low: 190 },
      { x: 48, open: 168, close: 154, high: 144, low: 174 },
      { x: 70, open: 154, close: 164, high: 148, low: 172 },
      { x: 92, open: 164, close: 150, high: 140, low: 170 },
      { x: 114, open: 150, close: 160, high: 144, low: 168 },
      { x: 136, open: 160, close: 144, high: 138, low: 166 },
      { x: 158, open: 144, close: 120, high: 112, low: 148 },
      { x: 180, open: 120, close: 106, high: 98, low: 126 },
      { x: 202, open: 106, close: 124, high: 102, low: 132 },
      { x: 224, open: 124, close: 140, high: 120, low: 152 },
      { x: 246, open: 140, close: 122, high: 116, low: 146 },
      { x: 268, open: 122, close: 104, high: 98, low: 126 },
      { x: 290, open: 104, close: 90, high: 84, low: 110 },
      { x: 312, open: 90, close: 78, high: 70, low: 96 },
      { x: 334, open: 78, close: 66, high: 58, low: 82 },
      { x: 356, open: 66, close: 56, high: 48, low: 72 },
    ],
  },
  GBPUSD: {
    symbol: "GBPUSD",
    timeframe: "H4 STUDY",
    framework: "Smart Money Concepts",
    structureLabel: "CHoCH + FVG Mitigation",
    zoneLabel: "Discount Order Block",
    rrLabel: "Controlled Position Sizing",
    zoneY: 162,
    zoneH: 26,
    bosY: 118,
    bosX1: 134,
    bosX2: 330,
    priceLabels: ["BSL Pool", "CHoCH", "FVG Imbalance", "Order Block", "SSL Sweep"],
    candles: [
      { x: 26, open: 92, close: 112, high: 86, low: 118 },
      { x: 48, open: 112, close: 132, high: 108, low: 140 },
      { x: 70, open: 132, close: 124, high: 118, low: 138 },
      { x: 92, open: 124, close: 148, high: 120, low: 154 },
      { x: 114, open: 148, close: 168, high: 144, low: 176 },
      { x: 136, open: 168, close: 184, high: 164, low: 196 },
      { x: 158, open: 184, close: 156, high: 148, low: 192 },
      { x: 180, open: 156, close: 132, high: 124, low: 160 },
      { x: 202, open: 132, close: 110, high: 104, low: 138 },
      { x: 224, open: 110, close: 136, high: 106, low: 144 },
      { x: 246, open: 136, close: 166, high: 132, low: 174 },
      { x: 268, open: 166, close: 142, high: 134, low: 170 },
      { x: 290, open: 142, close: 118, high: 112, low: 146 },
      { x: 312, open: 118, close: 96, high: 88, low: 122 },
      { x: 334, open: 96, close: 78, high: 70, low: 100 },
      { x: 356, open: 78, close: 64, high: 56, low: 82 },
    ],
  },
};

export function HeroMarketCanvas() {
  const [activeKey, setActiveKey] = useState<string>("XAUUSD");
  const prefersReducedMotion = useReducedMotion();
  const scenario = SCENARIOS[activeKey];

  return (
    <div className="relative max-w-full overflow-hidden rounded-xl border border-white/15 bg-[#0E1322] p-4 sm:p-5 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 rounded-full bg-[#8E98FF]" />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold tracking-wide text-white">
                {scenario.symbol}
              </span>
              <span className="rounded bg-[#3A4392]/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#C7D2FE]">
                {scenario.timeframe}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">{scenario.framework}</p>
          </div>
        </div>

        {/* Interactive study selector */}
        <div
          className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#070A13] p-1"
          role="tablist"
          aria-label="Illustrative market structure studies"
        >
          {Object.keys(SCENARIOS).map((sym) => (
            <button
              key={sym}
              type="button"
              role="tab"
              aria-selected={activeKey === sym}
              onClick={() => setActiveKey(sym)}
              className={cn(
                "rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer",
                activeKey === sym
                  ? "bg-[#3A4392] text-white"
                  : "text-slate-400 hover:text-white"
              )}
            >
              {sym}
            </button>
          ))}
        </div>
      </div>

      {/* Crisp Dark Institutional Candlestick SVG Canvas */}
      <div className="relative mt-4 overflow-hidden rounded-lg border border-white/10 bg-[#070A13]">
        <svg
          viewBox="0 0 460 232"
          className="h-auto w-full"
          role="img"
          aria-label={`Illustrative educational candlestick structure chart for ${scenario.symbol} demonstrating ${scenario.framework}`}
        >
          {[36, 76, 116, 156, 196].map((y, idx) => (
            <g key={y}>
              <line x1="0" y1={y} x2="386" y2={y} stroke="rgba(148,163,210,0.09)" strokeDasharray="3 4" />
              <text x="394" y={y + 3} fill="#64748B" fontSize="8.5" fontFamily="monospace">
                {scenario.priceLabels[idx]}
              </text>
            </g>
          ))}
          {[60, 140, 220, 300, 380].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="232" stroke="rgba(148,163,210,0.05)" />
          ))}

          <rect
            x="16"
            y={scenario.zoneY}
            width="368"
            height={scenario.zoneH}
            fill="rgba(58, 67, 146, 0.28)"
            stroke="rgba(142, 152, 255, 0.55)"
            strokeWidth="1"
          />
          <text
            x="24"
            y={scenario.zoneY + scenario.zoneH - 8}
            fill="#C7D2FE"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
          >
            {scenario.zoneLabel}
          </text>

          <line
            x1={scenario.bosX1}
            y1={scenario.bosY}
            x2={scenario.bosX2}
            y2={scenario.bosY}
            stroke="#9AA5FF"
            strokeWidth="1.3"
            strokeDasharray="4 3"
          />
          <rect
            x={scenario.bosX1}
            y={scenario.bosY - 17}
            width="126"
            height="14"
            rx="3"
            fill="#3A4392"
          />
          <text x={scenario.bosX1 + 6} y={scenario.bosY - 7} fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="600">
            {scenario.structureLabel}
          </text>

          {scenario.candles.map((c, idx) => {
            const isBull = c.close < c.open;
            const top = Math.min(c.open, c.close);
            const height = Math.max(5, Math.abs(c.close - c.open));
            const color = isBull ? "#10B981" : "#EF4444";
            return (
              <motion.g
                key={`${activeKey}-${idx}`}
                initial={false}
                animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.015 }}
              >
                <line x1={c.x} y1={c.high} x2={c.x} y2={c.low} stroke={color} strokeWidth="1.5" opacity="0.9" />
                <rect
                  x={c.x - 5}
                  y={top}
                  width="10"
                  height={height}
                  rx="1.2"
                  fill={isBull ? color : "#180B10"}
                  stroke={color}
                  strokeWidth="1.4"
                />
              </motion.g>
            );
          })}

          <path
            d="M224 198 L246 164 L356 60"
            fill="none"
            stroke="rgba(16, 185, 129, 0.4)"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <circle cx="224" cy="198" r="3.5" fill="#9AA5FF" />
        </svg>
      </div>

      {/* Footer metadata */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-3 text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-xs bg-emerald-500" />
            Structure Shift
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-xs bg-[#8E98FF]" />
            {scenario.rrLabel}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
          Illustrative Chart — Educational Use Only
        </span>
      </div>
    </div>
  );
}
