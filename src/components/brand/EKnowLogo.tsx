import React from "react";
import { cn } from "@/lib/utils";

interface EKnowLogoProps {
  className?: string;
  showSubtext?: boolean;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
}

/**
 * Vector logo mark faithfully preserving the official E-KNOW FX brand identity
 * (bold lowercase "e" integrated with 3 ascending bar-chart columns and an
 * upward-sweeping arrow in official #3A4392 Royal Blue on crisp white).
 */
export function EKnowLogo({ className, showSubtext = false, size = "md", inverted = false }: EKnowLogoProps) {
  const dimensions = {
    sm: { icon: 34, text: "text-base", sub: "text-[10px]" },
    md: { icon: 40, text: "text-lg", sub: "text-[10px]" },
    lg: { icon: 48, text: "text-2xl", sub: "text-xs" },
  }[size];

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "relative inline-flex items-center justify-center rounded-lg border p-1.5 shadow-xs",
          inverted
            ? "border-white/25 bg-white/10"
            : "border-[#3A4392]/20 bg-[#EEF1FB]"
        )}
        style={{ width: dimensions.icon, height: dimensions.icon }}
      >
        <svg
          viewBox="0 0 64 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Official E-KNOW FX lowercase 'e' */}
          <path
            d="M23.5 8C12.8 8 5 15.8 5 26.8C5 37.9 12.9 45.4 24.4 45.4C29.4 45.4 33.4 44.1 36.2 41.7V34.1C33.4 36.2 29.7 37.2 25.4 37.2C19.2 37.2 15.4 34.4 14.5 29.9H39.8C40.1 28.6 40.3 26.9 40.3 25.1C40.3 14.6 33.6 8 23.5 8ZM14.8 22.8C15.8 18.2 19 15.6 23.6 15.6C28.2 15.6 31.1 18.2 31.6 22.8H14.8Z"
            fill={inverted ? "#FFFFFF" : "#3A4392"}
          />
          {/* Three ascending bar-chart columns */}
          <rect x="31.5" y="34" width="6.2" height="11.5" rx="2" fill={inverted ? "#C7D2FE" : "#2A3275"} />
          <rect x="40.5" y="27" width="6.2" height="15.5" rx="2" fill={inverted ? "#E0E7FF" : "#3A4392"} />
          <rect x="49.5" y="19" width="6.2" height="19.5" rx="2" fill={inverted ? "#FFFFFF" : "#4E59BE"} />
          {/* Upward-sweeping growth arrow */}
          <path
            d="M22 48.2C34.5 48.5 46.8 43.8 55.2 34.8"
            stroke={inverted ? "#FDE68A" : "#3A4392"}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path d="M50.5 31.8L59.4 31.2L57.2 39.8L50.5 31.8Z" fill={inverted ? "#FDE68A" : "#3A4392"} />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-bold tracking-[0.04em]",
            inverted ? "text-white" : "text-[#0F172A]",
            dimensions.text
          )}
        >
          E-KNOW <span className={inverted ? "text-[#C7D2FE]" : "text-[#3A4392]"}>FX</span>
        </span>
        {showSubtext && (
          <span
            className={cn(
              "mt-1 font-medium uppercase tracking-[0.16em]",
              inverted ? "text-[#E0E7FF]" : "text-[#64748B]",
              dimensions.sub
            )}
          >
            Trading Education
          </span>
        )}
      </span>
    </span>
  );
}
