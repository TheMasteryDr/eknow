import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { getSiteSettings } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing access to EKnowFX educational content, trading tools, and website services.",
  alternates: { canonical: "/terms-of-use" },
};

export default async function TermsOfUsePage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Legal & Platform Governance"
        title="Terms of Use"
        description="Standard terms governing educational content, interactive calculators, and inquiries on the EKnowFX website (prepared for business and legal review)."
        breadcrumb={[{ label: "Terms of Use" }]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-slate-600 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs text-[#3A4392]">
            <strong>Governance Notice:</strong> Prepared for EKnowFX management and legal counsel review prior to
            production launch.
          </div>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">1. Strictly Educational Scope</h2>
          <p>
            All courses, mentorship sessions, strategy diagrams, blog guides, market outlooks, and trading calculators
            provided on {settings.siteName} are strictly for educational and informational purposes. Nothing on this
            website constitutes licensed financial advice, portfolio management, investment solicitation, or an offer to
            buy or sell any financial instrument.
          </p>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">2. No Performance Guarantees</h2>
          <p>
            EKnowFX makes no representation or warranty that any visitor or student will achieve profits or avoid losses.
            Historical chart examples and illustrative market analyses do not indicate future performance.
          </p>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">3. Calculator &amp; Tool Accuracy</h2>
          <p>
            The Position Size Calculator is provided as an educational utility. Broker contract sizes, pip values,
            exchange rates, spreads, commissions, and execution slippage vary by brokerage account. You remain solely
            responsible for verifying order parameters with your broker before placing any trade.
          </p>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">4. Intellectual Property</h2>
          <p>
            All original text, curricula, diagrams, and branding materials published on this site belong to EKnowFX and
            may not be reproduced, resold, or redistributed commercially without prior written authorisation.
          </p>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">5. Contact</h2>
          <p>
            Questions regarding these terms may be directed to{" "}
            <a href={`mailto:${settings.contactEmail}`} className="text-[#3A4392] underline">
              {settings.contactEmail}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
