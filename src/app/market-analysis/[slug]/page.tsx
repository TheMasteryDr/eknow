import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, Calculator } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { StrategyDiagram } from "@/components/charts/StrategyDiagram";

export const dynamic = "force-dynamic";

const DIAGRAM_MAP: Record<string, string> = {
  xauusd: "zoning",
  eurusd: "price-action",
  gbpusd: "smc",
  usdjpy: "trend",
};

interface KeyLevels {
  resistance?: string[];
  support?: string[];
  invalidation?: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await prisma.marketAnalysis.findUnique({ where: { slug } });
  if (!item || item.status !== "PUBLISHED") return { title: "Analysis Not Found" };

  return {
    title: item.seoTitle || item.title,
    description: item.seoDescription || item.summary,
    alternates: { canonical: `/market-analysis/${item.slug}` },
  };
}

export default async function MarketAnalysisDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await prisma.marketAnalysis.findUnique({ where: { slug } });
  if (!item || item.status !== "PUBLISHED") notFound();

  const levels = (item.keyLevels ?? {}) as KeyLevels;

  return (
    <>
      <PageHeader
        eyebrow={`${item.instrument} · ${item.timeframe} · ${formatDate(item.publishedAt)}`}
        title={item.title}
        description={item.summary}
        breadcrumb={[{ label: "Market Analysis", href: "/market-analysis" }, { label: item.instrument }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
          {item.isSampleContent && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-[#3A4392]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                <strong>Illustrative Educational Sample:</strong> This report is a sample structural breakdown created
                for educational demonstration—not a live market price quote or active trade recommendation.
              </span>
            </div>
          )}

          {/* Chart Frame */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            {item.chartImageUrl ? (
              <img
                src={item.chartImageUrl}
                alt={`${item.instrument} technical outlook`}
                className="w-full rounded-lg border border-slate-200 object-cover"
              />
            ) : (
              <StrategyDiagram diagramKey={DIAGRAM_MAP[item.diagramPreset] ?? "zoning"} />
            )}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>
                <strong className="text-[#0F172A]">Analyst:</strong> {item.analystName}
              </span>
              <span>
                <strong className="text-[#0F172A]">Structural Perspective:</strong> {item.bias}
              </span>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#0F172A]">Educational Breakdown</h2>
                <div className="mt-4 space-y-4 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                  {item.explanation}
                </div>
              </div>

              <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                <h2 className="font-display text-base font-semibold text-red-800">Risk Considerations</h2>
                <p className="mt-2 text-xs leading-relaxed text-red-800">{item.riskConsiderations}</p>
              </div>
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#3A4392]">
                  Key Structural Areas
                </h3>
                {levels.resistance && levels.resistance.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase text-red-600">Upper / Supply Zones</p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                      {levels.resistance.map((r, i) => (
                        <li key={i}>• {r}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {levels.support && levels.support.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase text-emerald-600">Lower / Demand Zones</p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                      {levels.support.map((s, i) => (
                        <li key={i}>• {s}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {levels.invalidation && (
                  <div className="mt-4 border-t border-slate-200 pt-3">
                    <p className="text-[11px] font-semibold uppercase text-[#3A4392]">Structural Invalidation</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{levels.invalidation}</p>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-[#3A4392]/25 bg-[#EEF1FB] p-5">
                <Calculator className="h-5 w-5 text-[#3A4392]" />
                <h3 className="mt-3 font-display text-base font-semibold text-[#0F172A]">
                  Size {item.instrument} Responsibly
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Never guess lot sizes. Calculate exact position risk before executing any scenario on demo or live
                  accounts.
                </p>
                <Link
                  href="/tools/position-size-calculator"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-[#3A4392] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2B3375]"
                >
                  Open Position Size Calculator
                </Link>
              </div>
            </aside>
          </div>

          <div className="pt-4">
            <Link
              href="/market-analysis"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#3A4392] hover:text-[#3A4392]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all market analyses
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
