import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/ui/PageHeader";
import { StrategyDiagram } from "@/components/charts/StrategyDiagram";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const strategy = await prisma.tradingStrategy.findUnique({ where: { slug } });
  if (!strategy || strategy.status !== "PUBLISHED") return { title: "Strategy Not Found" };

  return {
    title: strategy.seoTitle || strategy.name,
    description: strategy.seoDescription || strategy.shortDescription,
    alternates: { canonical: `/strategies/${strategy.slug}` },
  };
}

export default async function StrategyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const strategy = await prisma.tradingStrategy.findUnique({ where: { slug } });
  if (!strategy || strategy.status !== "PUBLISHED") {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow="Trading Framework"
        title={strategy.name}
        description={strategy.subtitle}
        breadcrumb={[{ label: "Trading Strategies", href: "/strategies" }, { label: strategy.name }]}
        action={{ label: "Master This in Mentorship", href: "/enroll" }}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[#3A4392]">
              Illustrative Structural Schematic
            </p>
            <StrategyDiagram diagramKey={strategy.diagramKey} />
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">Framework Overview</h2>
                <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-slate-600">
                  {strategy.overview}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-xl font-bold text-[#0F172A]">Core Structural Principles</h2>
                <ul className="mt-4 space-y-3">
                  {strategy.corePrinciples.map((principle, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-[#0F172A]">Risk Management Integration</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{strategy.riskFramework}</p>
              </div>
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#3A4392]">
                  Optimal Market Conditions
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{strategy.marketConditions}</p>

                <h3 className="mt-5 font-display text-sm font-semibold uppercase tracking-wider text-[#3A4392]">
                  Primary Timeframes
                </h3>
                <ul className="mt-2 space-y-1.5 font-mono text-xs text-slate-700">
                  {strategy.keyTimeframes.map((tf) => (
                    <li key={tf}>• {tf}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#3A4392]/25 bg-[#EEF1FB] p-5">
                <h3 className="font-display text-base font-semibold text-[#0F172A]">Practise With Mentors</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Use our Position Size Calculator alongside this framework, or join an EKnowFX cohort for live chart
                  drills.
                </p>
                <div className="mt-4 space-y-2.5">
                  <Link
                    href="/tools/position-size-calculator"
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-[#F5F7FC] px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#3A4392]"
                  >
                    Open Position Size Calculator
                  </Link>
                  <Link
                    href="/enroll"
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#3A4392] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2B3375]"
                  >
                    Start Enrollment
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-white p-4 text-[11px] leading-relaxed text-slate-600">
                <div className="flex items-start gap-2">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#3A4392]" />
                  <span>
                    No trading framework guarantees profitable outcomes. Always test strategies on demo accounts and
                    enforce strict stop-loss discipline.
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
