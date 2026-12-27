import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { getSiteSettings } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "EKnowFX Privacy Policy explaining how we collect, use, store, and protect personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Legal & Data Governance"
        title="Privacy Policy"
        description="Draft privacy notice prepared for EKnowFX business and legal review under applicable Nigerian Data Protection Act (NDPA) and international privacy principles."
        breadcrumb={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-slate-600 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs text-[#3A4392]">
            <strong>Governance Notice:</strong> This policy template has been structured for EKnowFX operations and
            should be reviewed by legal counsel prior to formal production publication.
          </div>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">1. Information We Collect</h2>
          <p>
            When you submit an enrollment inquiry, contact message, or newsletter subscription on {settings.siteName},
            we collect only the information you voluntarily provide: your full name, email address, phone and WhatsApp
            numbers, country, trading experience level, programme preferences, and inquiry message.
          </p>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">2. How We Use Your Data</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>To respond to your admissions, mentorship, or support requests.</li>
            <li>To share confirmed cohort schedules, curriculum information, and onboarding instructions.</li>
            <li>
              To send educational market articles and academy updates strictly where you have granted explicit opt-in
              consent.
            </li>
            <li>To maintain internal service quality, spam protection, and site security.</li>
          </ul>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">3. Consent &amp; Unsubscribe Rights</h2>
          <p>
            Marketing and educational newsletter emails are strictly opt-in. Every subscriber receives a direct
            unsubscribe mechanism and may withdraw consent at any time by contacting{" "}
            <a href={`mailto:${settings.contactEmail}`} className="text-[#3A4392] underline">
              {settings.contactEmail}
            </a>
            .
          </p>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">4. Data Protection &amp; Sharing</h2>
          <p>
            EKnowFX does not sell or rent your personal data to third-party brokers or marketing lists. Access to
            enrollment applications is restricted to authorised administrative staff via authenticated sessions.
          </p>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">5. Your Rights &amp; Contact</h2>
          <p>
            You may request access to, correction of, or deletion of your stored inquiry data by emailing{" "}
            <a href={`mailto:${settings.contactEmail}`} className="text-[#3A4392] underline">
              {settings.contactEmail}
            </a>{" "}
            or contacting {settings.primaryPhone}.
          </p>
        </div>
      </section>
    </>
  );
}
