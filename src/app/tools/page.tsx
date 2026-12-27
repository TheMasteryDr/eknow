import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Compass, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Trading Tools",
  description:
    "Access EKnowFX's broker-configurable Position Size Calculator and structured risk management utilities for Forex and Spot Gold (XAUUSD).",
  alternates: { canonical: "/tools" },
};

export default function ToolsHubPage() {
  return (
    <>
      <PageHeader
        eyebrow="Trading Utilities"
        title="Practical Risk & Analysis Tools"
        description="Institutional discipline requires accurate numbers before clicking execute. Use our trading tools to plan position sizing and reinforce consistent risk habits."
        breadcrumb={[{ label: "Trading Tools" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Primary Live Utility */}
            <div className="ek-card flex flex-col justify-between border-[#3A4392]/30 p-7 md:col-span-2">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#3A4392]/30 bg-[#EEF1FB] text-[#3A4392]">
                    <Calculator className="h-5 w-5" />
                  </span>
                  <span className="rounded bg-emerald-100 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
                    Live Interactive Tool
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-[#0F172A]">
                  Position Size Calculator
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Calculate exact standard, mini, and micro lot sizes for Major FX pairs, JPY crosses, and Spot Gold
                  (XAUUSD). Supports USD, NGN, GBP, and EUR accounts, configurable broker contract sizes, custom pip
                  increments, quote-to-account currency conversion, and transparent formula steps.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/tools/position-size-calculator"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3A4392] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2B3375]"
                >
                  Launch Position Size Calculator
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Companion Educational Resources */}
            <div className="space-y-6">
              <div className="ek-card p-6">
                <Compass className="h-5 w-5 text-[#3A4392]" />
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0F172A]">
                  Trading Framework Guides
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Pair accurate sizing with EKnowFX&apos;s Zoning Strategy, Smart Money Concepts, Trend Analysis, and
                  Price Action schematics.
                </p>
                <Link
                  href="/strategies"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A4392] hover:text-[#3A4392]"
                >
                  View Frameworks
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="ek-card p-6">
                <BookOpen className="h-5 w-5 text-[#3A4392]" />
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0F172A]">
                  Risk Management Reading
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Study drawdown mathematics, stop-loss placement, and gold volatility in our educational desk articles.
                </p>
                <Link
                  href="/blog/introduction-to-risk-management"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A4392] hover:text-[#3A4392]"
                >
                  Read Risk Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
