import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  const [
    totalEnrollments,
    newEnrollments,
    publishedProgrammes,
    draftProgrammes,
    publishedAnalyses,
    publishedBlogPosts,
    publishedTestimonials,
    activeSubscribers,
    unresolvedMessages,
    recentEnrollments,
  ] = await Promise.all([
    prisma.enrollmentApplication.count(),
    prisma.enrollmentApplication.count({ where: { leadStatus: "NEW" } }),
    prisma.programme.count({ where: { status: "PUBLISHED" } }),
    prisma.programme.count({ where: { status: "DRAFT" } }),
    prisma.marketAnalysis.count({ where: { status: "PUBLISHED" } }),
    prisma.blogPost.count({ where: { status: "PUBLISHED" } }),
    prisma.testimonial.count({ where: { status: "PUBLISHED" } }),
    prisma.newsletterSubscriber.count({ where: { subscribed: true } }),
    prisma.contactMessage.count({ where: { resolved: false } }),
    prisma.enrollmentApplication.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
  ]);

  return NextResponse.json({
    data: {
      counts: {
        totalEnrollments,
        newEnrollments,
        publishedProgrammes,
        draftProgrammes,
        publishedAnalyses,
        publishedBlogPosts,
        publishedTestimonials,
        activeSubscribers,
        unresolvedMessages,
      },
      recentEnrollments,
    },
  });
}
