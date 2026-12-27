import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedProgrammes } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trading Academy & Programmes",
  description:
    "Explore EKnowFX training programmes: Complete Forex Training, Live Trading & Market Analysis, and Personalised One-on-One Mentorship.",
  alternates: { canonical: "/academy" },
};

export default async function AcademyPage() {
  const programmes = await getPublishedProgrammes();

  return (
    <>
      <PageHeader
        eyebrow="EKnowFX Trading Academy"
        title="Structured Training Programmes"
        description="Three focused pathways—from all-in-one Complete Forex Training to Live Trading sessions and Private 1-on-1 Mentorship."
        breadcrumb={[{ label: "Academy" }]}
        action={{ label: "Start Enrollment", href: "/enroll" }}
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {programmes.map((prog) => (
              <article key={prog.id} className="ek-card flex h-full flex-col overflow-hidden">
                {prog.imageUrl && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-[#F5F7FC]">
                    <img
                      src={prog.imageUrl}
                      alt={prog.title}
                      className="h-full w-full object-cover object-[50%_16%] transition-transform duration-300 hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-900/25 to-transparent" />
                    <span className="absolute top-3 left-3 rounded-md border border-[#3A4392]/30 bg-white/92 px-2.5 py-1 font-mono text-[11px] font-medium text-[#3A4392] backdrop-blur-sm">
                      {prog.experienceLevel}
                    </span>
                    <span className="absolute top-3 right-3 rounded-md border border-slate-300 bg-white/92 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#3A4392]">
                      {prog.enrollmentStatus.replace("_", " ")}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0F172A]">{prog.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{prog.shortDescription}</p>

                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-y border-slate-200 py-3 text-xs text-slate-600">
                      <span>
                        <strong className="text-[#0F172A]">Format:</strong> {prog.trainingFormat}
                      </span>
                      <span>
                        <strong className="text-[#0F172A]">Tuition:</strong> {prog.priceDisplay || "On Inquiry"}
                      </span>
                    </div>

                    {prog.learningOutcomes.length > 0 && (
                      <ul className="mt-4 space-y-2 text-xs text-slate-700">
                        {prog.learningOutcomes.slice(0, 4).map((o, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 flex gap-2.5">
                    <Link
                      href={`/academy/${prog.slug}`}
                      className="flex-1 rounded-lg border border-slate-300 bg-[#F5F7FC] px-3.5 py-2.5 text-center text-xs font-semibold text-[#0F172A] hover:border-[#3A4392]"
                    >
                      View Syllabus
                    </Link>
                    <Link
                      href={`/enroll?programme=${prog.slug}`}
                      className="flex-1 rounded-lg bg-[#3A4392] px-3.5 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#2B3375]"
                    >
                      Enroll Now
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">Need Help Choosing?</h2>
              <p className="mt-1 text-sm text-slate-600">
                Speak with our admissions team for quick placement advice.
              </p>
            </div>
            <Link
              href="/enroll"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#3A4392] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2B3375]"
            >
              Talk to Admissions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
