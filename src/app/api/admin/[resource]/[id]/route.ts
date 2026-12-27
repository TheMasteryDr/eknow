import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import {
  programmeAdminSchema,
  strategyAdminSchema,
  marketAnalysisAdminSchema,
  blogPostAdminSchema,
  teamMemberAdminSchema,
  testimonialAdminSchema,
  faqAdminSchema,
  branchAdminSchema,
  mediaAssetAdminSchema,
} from "@/lib/validation";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string; id: string }> }
) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { resource, id } = await params;
  const body = await req.json();

  try {
    switch (resource) {
      case "programmes": {
        const parsed = programmeAdminSchema.partial().safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const updated = await prisma.programme.update({ where: { id }, data: parsed.data });
        return NextResponse.json({ data: updated });
      }
      case "strategies": {
        const parsed = strategyAdminSchema.partial().safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const updated = await prisma.tradingStrategy.update({ where: { id }, data: parsed.data });
        return NextResponse.json({ data: updated });
      }
      case "market-analysis": {
        const parsed = marketAnalysisAdminSchema.partial().safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const { keyLevels, ...rest } = parsed.data;
        const updated = await prisma.marketAnalysis.update({
          where: { id },
          data: { ...rest, ...(keyLevels !== undefined ? { keyLevels: keyLevels ?? undefined } : {}) },
        });
        return NextResponse.json({ data: updated });
      }
      case "blog": {
        const parsed = blogPostAdminSchema.partial().safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const updated = await prisma.blogPost.update({ where: { id }, data: parsed.data });
        return NextResponse.json({ data: updated });
      }
      case "team": {
        const parsed = teamMemberAdminSchema.partial().safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const updated = await prisma.teamMember.update({ where: { id }, data: parsed.data });
        return NextResponse.json({ data: updated });
      }
      case "testimonials": {
        const parsed = testimonialAdminSchema.partial().safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const updated = await prisma.testimonial.update({ where: { id }, data: parsed.data });
        return NextResponse.json({ data: updated });
      }
      case "faqs": {
        const parsed = faqAdminSchema.partial().safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const updated = await prisma.faq.update({ where: { id }, data: parsed.data });
        return NextResponse.json({ data: updated });
      }
      case "branches": {
        const parsed = branchAdminSchema.partial().safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const updated = await prisma.branch.update({ where: { id }, data: parsed.data });
        return NextResponse.json({ data: updated });
      }
      case "media": {
        const parsed = mediaAssetAdminSchema.partial().safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const updated = await prisma.mediaAsset.update({ where: { id }, data: parsed.data });
        return NextResponse.json({ data: updated });
      }
      case "newsletter": {
        const subscribed = Boolean(body.subscribed);
        const updated = await prisma.newsletterSubscriber.update({
          where: { id },
          data: { subscribed, unsubscribedAt: subscribed ? null : new Date() },
        });
        return NextResponse.json({ data: updated });
      }
      case "contact-messages": {
        const updated = await prisma.contactMessage.update({
          where: { id },
          data: { resolved: Boolean(body.resolved) },
        });
        return NextResponse.json({ data: updated });
      }
      default:
        return NextResponse.json({ error: `Cannot update resource: ${resource}` }, { status: 404 });
    }
  } catch (err) {
    console.error(`[PATCH /api/admin/${resource}/${id}]`, err);
    return NextResponse.json({ error: "Record not found or update failed." }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ resource: string; id: string }> }
) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { resource, id } = await params;

  try {
    switch (resource) {
      case "programmes":
        await prisma.programme.delete({ where: { id } });
        break;
      case "strategies":
        await prisma.tradingStrategy.delete({ where: { id } });
        break;
      case "market-analysis":
        await prisma.marketAnalysis.delete({ where: { id } });
        break;
      case "blog":
        await prisma.blogPost.delete({ where: { id } });
        break;
      case "team":
        await prisma.teamMember.delete({ where: { id } });
        break;
      case "testimonials":
        await prisma.testimonial.delete({ where: { id } });
        break;
      case "faqs":
        await prisma.faq.delete({ where: { id } });
        break;
      case "branches":
        await prisma.branch.delete({ where: { id } });
        break;
      case "media":
        await prisma.mediaAsset.delete({ where: { id } });
        break;
      case "newsletter":
        await prisma.newsletterSubscriber.delete({ where: { id } });
        break;
      case "contact-messages":
        await prisma.contactMessage.delete({ where: { id } });
        break;
      default:
        return NextResponse.json({ error: `Cannot delete resource: ${resource}` }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Record not found." }, { status: 404 });
  }
}
