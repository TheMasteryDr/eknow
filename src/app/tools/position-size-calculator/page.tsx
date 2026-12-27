import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { PositionSizeCalculator } from "@/components/tools/PositionSizeCalculator";

export const metadata: Metadata = {
  title: "Forex & Gold Position Size Calculator",
  description:
    "Free broker-configurable forex and XAUUSD position size calculator by EKnowFX. Calculate exact lot sizes, capital at risk, pip distance, and pip value.",
  alternates: { canonical: "/tools/position-size-calculator" },
};

export default function PositionSizeCalculatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Risk Management Utility"
        title="Forex & Gold Position Size Calculator"
        description="Determine precise lot sizes before entering any trade. Supports USD, NGN, GBP, and EUR accounts with customisable broker contract specifications."
        breadcrumb={[{ label: "Trading Tools", href: "/tools" }, { label: "Position Size Calculator" }]}
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <PositionSizeCalculator />

          {/* Educational Guidance Grid */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-base font-semibold text-[#0F172A]">
                1. Why Contract Size Matters
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Not every broker defines 1.00 lot identically—especially on Spot Gold (XAUUSD) or micro/cent accounts.
                Standard FX pairs typically use 100,000 units per lot and Gold uses 100 troy ounces, but mini contracts
                may use 10,000 units or 10 ounces. Always inspect your broker&apos;s instrument specification sheet.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-base font-semibold text-[#0F172A]">
                2. Conservative 0.01 Lot Flooring
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                When exact math yields 0.038 lots, rounding up to 0.04 exceeds your intended risk budget. EKnowFX
                conservatively floors the recommended broker lot size down to 0.03 so theoretical risk stays at or below
                your chosen risk percentage.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-base font-semibold text-[#0F172A]">
                3. Spreads, Slippage &amp; Commissions
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Real market execution incurs spreads, round-trip broker commissions, overnight financing swaps, and
                potential stop-order slippage during news events or market gaps. Factor these execution costs into your
                total risk budget.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-xl border border-amber-200 bg-white p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#3A4392]" />
              <p className="text-xs leading-relaxed text-slate-600">
                Want to master structured risk management, stop-loss placement, and multi-timeframe trade execution with
                a mentor?
              </p>
            </div>
            <Link
              href="/academy"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#3A4392] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2B3375]"
            >
              Explore Academy
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
