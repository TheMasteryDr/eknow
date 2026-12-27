import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, ShieldCheck, Target } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedBranches, getSiteSettings } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About EKnowFX",
  description:
    "Structured forex education, mentorship, and practical market training built around clarity and risk discipline.",
  alternates: { canonical: "/about" },
};

const LANDSCAPE_GALLERY = [
  {
    src: "/images/uploads/cohort-group.jpg",
    alt: "EKnowFX training cohort group photo",
    caption: "EKnowFX Training Cohort",
    pos: "object-[50%_20%]",
  },
  {
    src: "/images/uploads/full-team.jpg",
    alt: "EKnowFX leadership and operations team at Benin Finance Summit",
    caption: "EKnowFX Team — Benin Finance Summit",
    pos: "object-[50%_15%]",
  },
  {
    src: "/images/uploads/leadership-trio.jpg",
    alt: "EKnowFX founder and senior mentors",
    caption: "Mentorship & Analysis Leadership",
    pos: "object-[50%_15%]",
  },
  {
    src: "/images/uploads/founder-suit-card.jpg",
    alt: "Tomi Odunlami, CEO and Founder of EKnowFX",
    caption: "Tomi Odunlami — CEO & Founder",
    pos: "object-[50%_15%]",
  },
  {
    src: "/images/uploads/leadership-duo-1.jpg",
    alt: "EKnowFX executive leadership at summit",
    caption: "Executive Leadership",
    pos: "object-[50%_15%]",
  },
  {
    src: "/images/uploads/leadership-duo-2.jpg",
    alt: "EKnowFX leadership and community partners",
    caption: "Industry Events & Partnerships",
    pos: "object-[50%_15%]",
  },
];

const PORTRAIT_GALLERY = [
  {
    src: "/images/uploads/cert-graduate-1.jpg",
    alt: "EKnowFX founder presenting Certificate of Completion to graduate",
    caption: "Certificate of Completion",
  },
  {
    src: "/images/uploads/cert-mentor-student.jpg",
    alt: "EKnowFX mentor awarding training certificate",
    caption: "Mentorship Graduation",
  },
  {
    src: "/images/uploads/cert-graduate-2.jpg",
    alt: "Academy graduate with Tomi Odunlami",
    caption: "Verified Alumni",
  },
];

export default async function AboutPage() {
  const [settings, branches] = await Promise.all([getSiteSettings(), getPublishedBranches()]);

  return (
    <>
      <PageHeader
        eyebrow="About EKnowFX"
        title="More Than a Forex Training Academy."
        description="Structured technical education, strict risk management, and real mentorship—without hype."
        breadcrumb={[{ label: "About" }]}
        action={{ label: "Explore Programmes", href: "/academy" }}
      />

      {/* Landscape Institutional Gallery (3:2 matched ratio) */}
      <section className="border-b border-slate-200 bg-[#F5F7FC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3A4392]">
              Our Community &amp; Events
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0F172A]">
              Real People. Real Training Floor.
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LANDSCAPE_GALLERY.map((photo) => (
              <figure key={photo.src} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#F5F7FC]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={`h-full w-full object-cover ${photo.pos} transition-transform duration-300 hover:scale-[1.02]`}
                  />
                </div>
                <figcaption className="px-4 py-3 font-mono text-[11px] text-slate-600">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision & Principles — Crisp White */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="ek-card p-7">
              <Target className="h-5 w-5 text-[#3A4392]" />
              <h2 className="mt-4 font-display text-xl font-bold text-[#0F172A]">Our Mission</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Equip beginners and developing traders with objective market frameworks and strict risk habits so they
                can trade independently with composure.
              </p>
            </div>
            <div className="ek-card p-7">
              <Compass className="h-5 w-5 text-[#3A4392]" />
              <h2 className="mt-4 font-display text-xl font-bold text-[#0F172A]">Our Vision</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Stand as a respected trading education institution defined by discipline, honest risk communication, and
                durable skill development.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Multi-Timeframe Clarity", text: "Start on Daily & H4 structure before refining entries." },
              { title: "Demo-First Practice", text: "Validate rules on demo before risking live capital." },
              { title: "Strict Risk Caps", text: "Fixed-percentage sizing and objective stop-losses." },
              { title: "Zero Hype", text: "No guaranteed returns and no account management." },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-slate-200 bg-white p-5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <h3 className="mt-3 font-display text-sm font-semibold text-[#0F172A]">{card.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{card.text}</p>
              </div>
            ))}
          </div>

          {/* Native 3:4 Portrait Graduates Gallery inside contrasting dark frame */}
          <div className="mt-14 rounded-2xl bg-[#0A0D16] p-6 sm:p-9">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9AA5FF]">
              Graduates &amp; Certification
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-white">
              Celebrating Trained Traders
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {PORTRAIT_GALLERY.map((photo) => (
                <figure key={photo.src} className="overflow-hidden rounded-xl border border-white/15 bg-white">
                  <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="h-full w-full object-cover object-[50%_18%] transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="px-4 py-3 font-mono text-[11px] font-medium text-slate-600">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          {branches.length > 0 && (
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {branches.map((branch) => (
                <div key={branch.id} className="ek-card p-5">
                  <p className="font-mono text-xs text-[#3A4392]">
                    {branch.city}, {branch.state}
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold text-[#0F172A]">{branch.name}</h3>
                  <p className="mt-1 text-xs text-slate-600">{branch.address}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-col justify-between gap-4 rounded-xl border border-amber-200 bg-white p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#3A4392]" />
              <p className="text-xs leading-relaxed text-slate-600">{settings.riskDisclaimer}</p>
            </div>
            <Link
              href="/enroll"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#3A4392] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2B3375]"
            >
              Get Started
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
