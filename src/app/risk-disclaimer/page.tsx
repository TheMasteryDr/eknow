import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getSiteSettings } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trading Risk Disclaimer",
  description:
    "Important risk disclosure regarding foreign exchange, gold (XAUUSD), and leveraged CFD trading education provided by EKnowFX.",
  alternates: { canonical: "/risk-disclaimer" },
};

export default async function RiskDisclaimerPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Compliance & Investor Protection"
        title="Trading Risk Disclaimer"
        description="Please read this risk disclosure carefully before engaging with any forex educational materials, market analyses, or trading tools."
        breadcrumb={[{ label: "Risk Disclaimer" }]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-slate-600 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#3A4392]" />
              <p className="text-sm font-medium leading-relaxed text-amber-950">{settings.riskDisclaimer}</p>
            </div>
          </div>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">High Risk of Leveraged Trading</h2>
          <p>
            Trading foreign exchange (forex), spot precious metals (such as XAUUSD / Gold), and other leveraged
            financial instruments carries a high level of risk and may not be suitable for all individuals. Leverage can
            amplify losses as rapidly as gains, and you may lose all or more than your initial deposited capital. Never
            trade with borrowed funds or money required for essential living expenses.
          </p>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">Educational &amp; Informational Nature</h2>
          <p>
            EKnowFX operates solely as a trading education and market analysis provider. All curricula, strategy
            frameworks, articles, live walkthroughs, and sample market outlooks reflect educational methodologies and
            personal analytical perspectives—never personalised financial, legal, or tax advice.
          </p>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">No Account Management or Investment Collection</h2>
          <p>
            EKnowFX does not collect investor funds for account management, pooled investment schemes, or guaranteed
            monthly return programmes on this website. Always exercise caution against impersonators promising fixed
            profits in the name of any trading academy.
          </p>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">Independent Responsibility</h2>
          <p>
            Before deciding to trade live financial markets, carefully assess your financial objectives, level of
            experience, and risk appetite. Practise thoroughly on a regulated broker&apos;s demo account and seek
            independent licensed financial advice if you are uncertain.
          </p>
        </div>
      </section>
    </>
  );
}
