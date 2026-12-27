import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { newsletterSchema } from "@/lib/validation";
import { requireAdminApi } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please enter a valid email address and confirm consent.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const subscriber = await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {
        subscribed: true,
        consentGiven: true,
        unsubscribedAt: null,
        fullName: parsed.data.fullName || undefined,
      },
      create: {
        email,
        fullName: parsed.data.fullName || null,
        consentGiven: true,
        subscribed: true,
        source: parsed.data.source || "footer",
      },
    });

    return NextResponse.json(
      {
        success: true,
        id: subscriber.id,
        unsubscribeToken: subscriber.unsubscribeToken,
        message: "Subscribed to EKnowFX educational updates and market insights. You may unsubscribe at any time.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/newsletter]", err);
    return NextResponse.json({ error: "Could not process your subscription right now." }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("unsubscribe");

  if (token) {
    const existing = await prisma.newsletterSubscriber.findUnique({ where: { unsubscribeToken: token } });
    if (!existing) {
      return NextResponse.json({ error: "Invalid unsubscribe link." }, { status: 404 });
    }
    await prisma.newsletterSubscriber.update({
      where: { id: existing.id },
      data: { subscribed: false, unsubscribedAt: new Date() },
    });
    return NextResponse.json({ success: true, message: "You have been unsubscribed from EKnowFX emails." });
  }

  const { error } = await requireAdminApi();
  if (error) return error;

  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ data: subscribers });
}
