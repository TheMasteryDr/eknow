import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { ArrowRight, BookOpen, GraduationCap, Inbox, LineChart, Mail, ShieldAlert } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [
    totalLeads,
    newLeads,
    programmesCount,
    draftBranchesCount,
    publishedAnalyses,
    publishedPosts,
    publishedTestimonials,
    subscribersCount,
    unresolvedContacts,
    recentLeads,
  ] = await Promise.all([
    prisma.enrollmentApplication.count(),
    prisma.enrollmentApplication.count({ where: { leadStatus: "NEW" } }),
    prisma.programme.count({ where: { status: "PUBLISHED" } }),
    prisma.branch.count({ where: { status: "DRAFT" } }),
    prisma.marketAnalysis.count({ where: { status: "PUBLISHED" } }),
    prisma.blogPost.count({ where: { status: "PUBLISHED" } }),
    prisma.testimonial.count({ where: { status: "PUBLISHED" } }),
    prisma.newsletterSubscriber.count({ where: { subscribed: true } }),
    prisma.contactMessage.count({ where: { resolved: false } }),
    prisma.enrollmentApplication.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
  ]);

  const metrics = [
    { label: "Total Enrollment Leads", value: totalLeads, sub: `${newLeads} new`, icon: Inbox, href: "/admin/enrollments" },
    { label: "Published Programmes", value: programmesCount, sub: "Academy catalog", icon: GraduationCap, href: "/admin/content/programmes" },
    { label: "Market Analyses", value: publishedAnalyses, sub: "Published outlooks", icon: LineChart, href: "/admin/content/market-analysis" },
    { label: "Educational Articles", value: publishedPosts, sub: "Published guides", icon: BookOpen, href: "/admin/content/blog" },
    { label: "Active Subscribers", value: subscribersCount, sub: "Opt-in newsletter", icon: Mail, href: "/admin/content/newsletter" },
    { label: "Open Contact Messages", value: unresolvedContacts, sub: "Needs reply", icon: Inbox, href: "/admin/content/contact-messages" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#0F172A]">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-slate-600">
          Monitor admissions leads, manage draft vs. published content, and verify company records.
        </p>
      </div>

      {/* Pre-launch verification notice */}
      {(draftBranchesCount > 0 || publishedTestimonials === 0) && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-[#3A4392]">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold">Content Governance Reminder</p>
              <p className="mt-1 text-amber-900">
                {draftBranchesCount > 0 &&
                  `${draftBranchesCount} historical branch record(s) (Ibadan & Benin City) are held in DRAFT pending physical office verification. `}
                {publishedTestimonials === 0 &&
                  `No verified student testimonials are currently PUBLISHED (the public homepage section stays hidden automatically until approved entries exist).`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <Link key={m.label} href={m.href} className="ek-card flex items-start justify-between p-5">
              <div>
                <p className="text-xs text-slate-600">{m.label}</p>
                <p className="mt-2 font-display text-3xl font-bold text-[#0F172A] tabular-nums">{m.value}</p>
                <p className="mt-1 text-[11px] text-slate-500">{m.sub}</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3A4392]/25 bg-[#EEF1FB] text-[#3A4392]">
                <Icon className="h-5 w-5" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Recent Enrollment Applications */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">Recent Enrollment Inquiries</h2>
          <Link href="/admin/enrollments" className="inline-flex items-center gap-1 text-xs font-semibold text-[#3A4392] hover:text-[#3A4392]">
            Manage all leads
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentLeads.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No enrollment inquiries yet. Submissions from <code className="text-[#3A4392]">/enroll</code> will appear
            here automatically.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4">Applicant</th>
                  <th className="py-2.5 pr-4">Programme</th>
                  <th className="py-2.5 pr-4">Format</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-[#0F172A]">{lead.fullName}</p>
                      <p className="text-[11px] text-slate-500">{lead.email}</p>
                    </td>
                    <td className="py-3 pr-4 text-slate-700">{lead.programmeName}</td>
                    <td className="py-3 pr-4 text-slate-600">{lead.preferredFormat}</td>
                    <td className="py-3 pr-4">
                      <span className="rounded bg-[#EEF1FB] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#3A4392]">
                        {lead.leadStatus}
                      </span>
                    </td>
                    <td className="py-3 text-slate-500">{formatDate(lead.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
