import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { getPublishedFaqs, getSiteSettings } from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about EKnowFX forex training, mentorship programmes, beginners, online and physical classes, strategies, and trading risks.",
  alternates: { canonical: "/faqs" },
};

export default async function FaqsPage() {
  const [faqs, settings] = await Promise.all([getPublishedFaqs(), getSiteSettings()]);
  const whatsappHref = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappDefaultMessage);

  return (
    <>
      <PageHeader
        eyebrow="Admissions & General Support"
        title="Frequently Asked Questions"
        description="Transparent answers about EKnowFX training pathways, mentorship formats, regional centres, and our risk-first educational standards."
        breadcrumb={[{ label: "FAQs" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={faqs} showCategoryFilter />

          <div className="mt-12 rounded-xl border border-slate-200 bg-white p-7 text-center">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Still Have a Question?</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
              Speak directly with our admissions coordinators regarding upcoming cohort calendars, tuition structures, or
              one-on-one mentorship availability.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/enroll"
                className="inline-flex items-center gap-2 rounded-lg bg-[#3A4392] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2B3375]"
              >
                Start Enrollment Inquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-900 hover:border-emerald-500 hover:bg-emerald-100"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
