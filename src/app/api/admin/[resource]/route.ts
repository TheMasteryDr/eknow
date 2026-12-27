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

export async function GET(_req: NextRequest, { params }: { params: Promise<{ resource: string }> }) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { resource } = await params;

  switch (resource) {
    case "programmes":
      return NextResponse.json({ data: await prisma.programme.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }) });
    case "strategies":
      return NextResponse.json({ data: await prisma.tradingStrategy.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }) });
    case "market-analysis":
      return NextResponse.json({ data: await prisma.marketAnalysis.findMany({ orderBy: { publishedAt: "desc" } }) });
    case "blog":
      return NextResponse.json({ data: await prisma.blogPost.findMany({ orderBy: { publishedAt: "desc" } }) });
    case "team":
      return NextResponse.json({ data: await prisma.teamMember.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }) });
    case "testimonials":
      return NextResponse.json({ data: await prisma.testimonial.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }) });
    case "faqs":
      return NextResponse.json({ data: await prisma.faq.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }) });
    case "branches":
      return NextResponse.json({ data: await prisma.branch.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }) });
    case "media":
      return NextResponse.json({ data: await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } }) });
    case "newsletter":
      return NextResponse.json({ data: await prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: "desc" } }) });
    case "contact-messages":
      return NextResponse.json({ data: await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }) });
    default:
      return NextResponse.json({ error: `Unknown admin resource: ${resource}` }, { status: 404 });
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ resource: string }> }) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { resource } = await params;
  const body = await req.json();

  try {
    switch (resource) {
      case "programmes": {
        const parsed = programmeAdminSchema.safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const created = await prisma.programme.create({ data: parsed.data });
        return NextResponse.json({ data: created }, { status: 201 });
      }
      case "strategies": {
        const parsed = strategyAdminSchema.safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const created = await prisma.tradingStrategy.create({ data: parsed.data });
        return NextResponse.json({ data: created }, { status: 201 });
      }
      case "market-analysis": {
        const parsed = marketAnalysisAdminSchema.safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const { keyLevels, ...rest } = parsed.data;
        const created = await prisma.marketAnalysis.create({
          data: { ...rest, keyLevels: keyLevels ?? undefined },
        });
        return NextResponse.json({ data: created }, { status: 201 });
      }
      case "blog": {
        const parsed = blogPostAdminSchema.safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const created = await prisma.blogPost.create({ data: parsed.data });
        return NextResponse.json({ data: created }, { status: 201 });
      }
      case "team": {
        const parsed = teamMemberAdminSchema.safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const created = await prisma.teamMember.create({ data: parsed.data });
        return NextResponse.json({ data: created }, { status: 201 });
      }
      case "testimonials": {
        const parsed = testimonialAdminSchema.safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const created = await prisma.testimonial.create({ data: parsed.data });
        return NextResponse.json({ data: created }, { status: 201 });
      }
      case "faqs": {
        const parsed = faqAdminSchema.safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const created = await prisma.faq.create({ data: parsed.data });
        return NextResponse.json({ data: created }, { status: 201 });
      }
      case "branches": {
        const parsed = branchAdminSchema.safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const created = await prisma.branch.create({ data: parsed.data });
        return NextResponse.json({ data: created }, { status: 201 });
      }
      case "media": {
        const parsed = mediaAssetAdminSchema.safeParse(body);
        if (!parsed.success) return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
        const created = await prisma.mediaAsset.create({ data: parsed.data });
        return NextResponse.json({ data: created }, { status: 201 });
      }
      default:
        return NextResponse.json({ error: `Cannot create resource: ${resource}` }, { status: 404 });
    }
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === "P2002") {
      return NextResponse.json({ error: "A record with this unique slug or email already exists." }, { status: 409 });
    }
    console.error(`[POST /api/admin/${resource}]`, err);
    return NextResponse.json({ error: "Failed to save record." }, { status: 500 });
  }
}
