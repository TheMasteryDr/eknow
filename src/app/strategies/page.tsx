import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StrategyDiagram } from "@/components/charts/StrategyDiagram";
import { getPublishedStrategies } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trading Strategies & Frameworks",
  description:
    "Explore EKnowFX's core trading frameworks: The Zoning Strategy, Smart Money Concepts, Trend Analysis, and Clean Price Action.",
  alternates: { canonical: "/strategies" },
};

export default async function StrategiesPage() {
  const strategies = await getPublishedStrategies();

  return (
    <>
      <PageHeader
        eyebrow="Analytical Methodology"
        title="Our Trading Frameworks."
        description="Structured, repeatable technical frameworks engineered to build directional clarity, objective entry criteria, and disciplined risk boundaries—without promising guaranteed win rates."
        breadcrumb={[{ label: "Trading Strategies" }]}
        action={{ label: "Learn These in the Academy", href: "/academy" }}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {strategies.map((strat) => (
              <article key={strat.id} className="ek-card flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <StrategyDiagram diagramKey={strat.diagramKey} />
                  <h2 className="mt-6 font-display text-2xl font-bold text-[#0F172A]">{strat.name}</h2>
                  <p className="mt-1 text-xs font-medium text-[#3A4392]">{strat.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{strat.shortDescription}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {strat.keyTimeframes.map((tf) => (
                      <span
                        key={tf}
                        className="rounded border border-slate-200 bg-[#F5F7FC] px-2.5 py-1 font-mono text-[11px] text-slate-600"
                      >
                        {tf}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <Link
                    href={`/strategies/${strat.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#3A4392] hover:text-[#3A4392]"
                  >
                    Read Full Framework Guide
                    <ArrowRight className="h-4 w-4" />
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
