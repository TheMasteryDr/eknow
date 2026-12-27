import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/ui/PageHeader";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = await prisma.teamMember.findUnique({ where: { slug } });
  if (!member || member.status !== "PUBLISHED") return { title: "Team Member Not Found" };

  return {
    title: `${member.name} — ${member.role}`,
    description: member.shortBio,
    alternates: { canonical: `/team/${member.slug}` },
  };
}

export default async function TeamMemberDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = await prisma.teamMember.findUnique({ where: { slug } });
  if (!member || member.status !== "PUBLISHED") notFound();

  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const socials = [
    { label: "LinkedIn", url: member.linkedinUrl },
    { label: "X / Twitter", url: member.twitterUrl },
    { label: "Instagram", url: member.instagramUrl },
    { label: "Telegram", url: member.telegramUrl },
  ].filter((s) => Boolean(s.url));

  return (
    <>
      <PageHeader
        eyebrow={member.branch || "EKnowFX Leadership"}
        title={member.name}
        description={member.role}
        breadcrumb={[{ label: "Our Team", href: "/team" }, { label: member.name }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              {member.imageUrl ? (
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="h-24 w-24 shrink-0 rounded-xl border border-[#3A4392]/25 object-cover object-[50%_15%]"
                />
              ) : (
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-[#3A4392]/25 bg-[#EEF1FB] font-display text-3xl font-bold text-[#3A4392]">
                  {initials}
                </div>
              )}
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">{member.name}</h2>
                <p className="mt-1 text-sm font-medium text-[#3A4392]">{member.role}</p>
                {member.branch && <p className="mt-1 text-xs text-slate-500">{member.branch}</p>}
              </div>
            </div>

            <div className="mt-7 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {member.fullBio}
            </div>

            {member.expertise.length > 0 && (
              <div className="mt-7 border-t border-slate-200 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#3A4392]">Areas of Focus</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {member.expertise.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-[#F5F7FC] px-3 py-1.5 text-xs text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F5F7FC] px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-[#3A4392] hover:text-[#3A4392]"
                  >
                    {s.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <Link
                href="/team"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3A4392] hover:text-[#3A4392]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Our Team
              </Link>
              <Link
                href="/enroll"
                className="inline-flex items-center gap-2 rounded-lg bg-[#3A4392] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2B3375]"
              >
                Enroll With EKnowFX
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
