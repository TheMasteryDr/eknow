import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedAnalyses } from "@/lib/site-data";
import { formatDate } from "@/lib/utils";
import { StrategyDiagram } from "@/components/charts/StrategyDiagram";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Market Analysis & Educational Outlooks",
  description:
    "Explore structured forex and gold (XAUUSD, EURUSD, GBPUSD, USDJPY) educational market outlooks published by the EKnowFX analysis desk.",
  alternates: { canonical: "/market-analysis" },
};

const DIAGRAM_MAP: Record<string, string> = {
  xauusd: "zoning",
  eurusd: "price-action",
  gbpusd: "smc",
  usdjpy: "trend",
};

export default async function MarketAnalysisPage({
  searchParams,
}: {
  searchParams: Promise<{ instrument?: string }>;
}) {
  const { instrument } = await searchParams;
  const allAnalyses = await getPublishedAnalyses();
  const instruments = ["ALL", ...Array.from(new Set(allAnalyses.map((a) => a.instrument)))];
  const selected = instrument && instrument !== "ALL" ? instrument.toUpperCase() : "ALL";
  const filtered =
    selected === "ALL" ? allAnalyses : allAnalyses.filter((a) => a.instrument.toUpperCase() === selected);

  return (
    <>
      <PageHeader
        eyebrow="Research & Market Outlooks"
        title="Structured Market Analysis"
        description="Top-down technical breakdowns across Spot Gold (XAUUSD) and major currency pairs illustrating market structure, key reaction zones, and invalidation discipline."
        breadcrumb={[{ label: "Market Analysis" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#3A4392]" />
            <p>
              <strong>Educational Purpose Only:</strong> Analyses displayed below are technical case studies and
              educational market perspectives—not personalised investment advice, live trade signals, or guaranteed
              market forecasts. Entries tagged <em>Illustrative Sample</em> serve as structural study templates until
              updated by EKnowFX analysts via the Admin Dashboard.
            </p>
          </div>

          {/* Instrument Filter Bar */}
          <div className="mb-8 flex flex-wrap gap-2">
            {instruments.map((sym) => (
              <Link
                key={sym}
                href={sym === "ALL" ? "/market-analysis" : `/market-analysis?instrument=${sym}`}
                className={
                  selected === sym
                    ? "rounded-lg border border-[#3A4392] bg-[#EEF1FB] px-3.5 py-2 font-mono text-xs font-semibold text-[#0F172A]"
                    : "rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs text-slate-600 hover:text-[#3A4392]"
                }
              >
                {sym}
              </Link>
            ))}
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {filtered.map((item) => (
              <article key={item.id} className="ek-card flex h-full flex-col justify-between p-6">
                <div>
                  {item.chartImageUrl ? (
                    <img
                      src={item.chartImageUrl}
                      alt={`${item.instrument} market outlook chart`}
                      className="h-44 w-full rounded-lg border border-slate-200 object-cover"
                    />
                  ) : (
                    <StrategyDiagram diagramKey={DIAGRAM_MAP[item.diagramPreset] ?? "zoning"} compact />
                  )}

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#EEF1FB] px-2.5 py-1 font-mono text-xs font-bold text-[#3A4392]">
                        {item.instrument}
                      </span>
                      <span className="font-mono text-xs text-slate-500">{item.timeframe}</span>
                    </div>
                    {item.isSampleContent && (
                      <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#3A4392]">
                        Illustrative Sample
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3.5 font-display text-xl font-bold text-[#0F172A]">{item.title}</h2>
                  <p className="mt-1 text-xs font-medium text-[#3A4392]">Outlook: {item.bias}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-xs">
                  <span className="text-slate-500">
                    {item.analystName} · {formatDate(item.publishedAt)}
                  </span>
                  <Link
                    href={`/market-analysis/${item.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#3A4392] hover:text-[#3A4392]"
                  >
                    Read Analysis
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
