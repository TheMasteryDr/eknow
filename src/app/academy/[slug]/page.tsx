import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageCircle, ShieldAlert } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";

export const dynamic = "force-dynamic";

interface CurriculumModule {
  title: string;
  summary: string;
  topics: string[];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const programme = await prisma.programme.findUnique({ where: { slug } });
  if (!programme || programme.status !== "PUBLISHED") return { title: "Programme Not Found" };

  return {
    title: programme.seoTitle || programme.title,
    description: programme.seoDescription || programme.shortDescription,
    alternates: { canonical: `/academy/${programme.slug}` },
  };
}

export default async function ProgrammeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [programme, settings] = await Promise.all([
    prisma.programme.findUnique({ where: { slug } }),
    getSiteSettings(),
  ]);

  if (!programme || programme.status !== "PUBLISHED") {
    notFound();
  }

  const modules = Array.isArray(programme.curriculumModules)
    ? (programme.curriculumModules as unknown as CurriculumModule[])
    : [];

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello EKnowFX Admissions, I would like to inquire about the "${programme.title}" programme.`
  );

  return (
    <>
      <PageHeader
        eyebrow={`Academy Programme · ${programme.experienceLevel}`}
        title={programme.title}
        description={programme.tagline}
        breadcrumb={[{ label: "Academy", href: "/academy" }, { label: programme.title }]}
        action={{ label: "Enroll in This Programme", href: `/enroll?programme=${programme.slug}` }}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Main Syllabus Content */}
            <div className="space-y-10 lg:col-span-8">
              {programme.imageUrl && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <img
                    src={programme.imageUrl}
                    alt={programme.title}
                    className="aspect-[16/10] w-full object-cover object-[50%_16%]"
                  />
                </div>
              )}
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">Programme Overview</h2>
                <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-slate-600">
                  {programme.fullDescription}
                </p>
              </div>

              {programme.learningOutcomes.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
                  <h2 className="font-display text-xl font-bold text-[#0F172A]">Key Learning Outcomes</h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {programme.learningOutcomes.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {modules.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#0F172A]">Curriculum Architecture</h2>
                  <div className="mt-5 space-y-4">
                    {modules.map((mod, idx) => (
                      <div key={idx} className="rounded-xl border border-slate-200 bg-white p-6">
                        <p className="font-mono text-xs text-[#3A4392]">Module 0{idx + 1}</p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-[#0F172A]">{mod.title}</h3>
                        <p className="mt-1.5 text-sm text-slate-600">{mod.summary}</p>
                        {mod.topics?.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {mod.topics.map((topic, ti) => (
                              <span
                                key={ti}
                                className="rounded-md border border-slate-200 bg-[#F5F7FC] px-2.5 py-1 text-xs text-slate-700"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-amber-200 bg-white p-5 text-xs leading-relaxed text-slate-600">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#3A4392]" />
                  <p>
                    <strong className="text-[#3A4392]">Educational Disclosure:</strong> {settings.riskDisclaimer}
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Enrollment Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-xl border border-[#3A4392]/25 bg-white p-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3A4392]">
                  Admissions Summary
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">{programme.title}</h3>

                <dl className="mt-5 space-y-3 border-y border-slate-200 py-4 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Experience Level</dt>
                    <dd className="font-medium text-[#0F172A]">{programme.experienceLevel}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Training Format</dt>
                    <dd className="font-medium text-[#0F172A]">{programme.trainingFormat}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Duration</dt>
                    <dd className="font-medium text-[#0F172A]">{programme.duration || "Confirmed on inquiry"}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Tuition</dt>
                    <dd className="font-medium text-[#3A4392]">
                      {programme.priceDisplay || "Contact Admissions"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Status</dt>
                    <dd className="font-mono text-xs font-semibold text-emerald-600">
                      {programme.enrollmentStatus.replace("_", " ")}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 space-y-3">
                  <Link
                    href={`/enroll?programme=${programme.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#3A4392] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2B3375]"
                  >
                    Enroll Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-900 hover:border-emerald-500 hover:bg-emerald-100"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    Ask Admissions on WhatsApp
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
