import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { EnrollmentForm } from "@/components/forms/EnrollmentForm";
import { getPublishedProgrammes, getSiteSettings } from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Enroll at EKnowFX",
  description:
    "Apply for structured forex education, Smart Money Concepts training, or personalised one-on-one trading mentorship at EKnowFX.",
  alternates: { canonical: "/enroll" },
};

export default async function EnrollPage({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string }>;
}) {
  const { programme } = await searchParams;
  const [programmes, settings] = await Promise.all([getPublishedProgrammes(), getSiteSettings()]);
  const whatsappHref = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappDefaultMessage);

  return (
    <>
      <PageHeader
        eyebrow="Admissions Application"
        title="Start Your EKnowFX Enrollment"
        description="Submit your learning background and preferred programme below. Our admissions team will follow up with confirmed cohort schedules, curriculum guidance, and enrollment steps."
        breadcrumb={[{ label: "Enroll" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <EnrollmentForm
                programmes={programmes.map((p) => ({
                  id: p.id,
                  slug: p.slug,
                  title: p.title,
                  experienceLevel: p.experienceLevel,
                }))}
                initialProgrammeSlug={programme}
                whatsappNumber={settings.whatsappNumber}
                sourcePage={programme ? `/enroll?programme=${programme}` : "/enroll"}
              />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-[#0F172A]">What Happens Next?</h2>
                <ol className="mt-4 space-y-3.5 text-xs leading-relaxed text-slate-600">
                  {[
                    "Your inquiry is recorded securely in our admissions portal with a tracking reference.",
                    "An EKnowFX coordinator reviews your experience level and preferred format.",
                    "We contact you via email or WhatsApp with confirmed cohort start dates, tuition, and placement advice.",
                    "You decide comfortably—zero pressure and zero unverified claims.",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-6">
                <h3 className="font-display text-base font-semibold text-[#0F172A]">Prefer Immediate Chat?</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-emerald-900">
                  Speak directly with EKnowFX Admissions on WhatsApp ({settings.primaryPhone}) for rapid cohort
                  questions.
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="rounded-xl border border-amber-200 bg-white p-5 text-[11px] leading-relaxed text-slate-600">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3A4392]" />
                  <p>{settings.riskDisclaimer}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
