import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedTeam } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Team & Mentors",
  description:
    "Meet the leadership, mentors, and market analysts associated with EKnowFX.",
  alternates: { canonical: "/team" },
};

export default async function TeamPage() {
  const team = await getPublishedTeam();

  return (
    <>
      <PageHeader
        eyebrow="Leadership & Mentorship Desk"
        title="The Team Behind EKnowFX"
        description="Structured market education is only as credible as the people teaching it. Explore the leaders, educators, and analysts guiding our trading community."
        breadcrumb={[{ label: "Our Team" }]}
        action={{ label: "Speak With Admissions", href: "/enroll" }}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Authentic Full Team Feature Banner — matched 3:2 grid so zero faces are clipped */}
          <div className="mb-10 grid gap-5 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <img
                src="/images/uploads/full-team.jpg"
                alt="EKnowFX leadership and operations team"
                className="aspect-[3/2] w-full object-cover object-center"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <img
                src="/images/uploads/summit-team.jpg"
                alt="EKnowFX mentors and community team"
                className="aspect-[3/2] w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {team.map((member) => {
              const initials = member.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

              return (
                <article key={member.id} className="ek-card flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-start gap-4">
                      {member.imageUrl ? (
                        <img
                          src={member.imageUrl}
                          alt={member.name}
                          className="h-18 w-18 shrink-0 rounded-xl border border-[#3A4392]/25 object-cover object-[50%_15%]"
                        />
                      ) : (
                        <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-xl border border-[#3A4392]/25 bg-[#EEF1FB] font-display text-2xl font-bold text-[#3A4392]">
                          {initials}
                        </div>
                      )}
                      <div>
                        <h2 className="font-display text-xl font-bold text-[#0F172A]">{member.name}</h2>
                        <p className="text-sm font-medium text-[#3A4392]">{member.role}</p>
                        {member.branch && <p className="mt-0.5 text-xs text-slate-500">{member.branch}</p>}
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-slate-600">{member.shortBio}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {member.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="rounded border border-slate-200 bg-[#F5F7FC] px-2.5 py-1 text-xs text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                    <Link
                      href={`/team/${member.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A4392] hover:text-[#3A4392]"
                    >
                      View Mentor Profile
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
