import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validation";
import { requireAdminApi } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the required fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const created = await prisma.contactMessage.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        subject: parsed.data.subject,
        message: parsed.data.message,
        consentToContact: parsed.data.consentToContact,
      },
    });

    return NextResponse.json(
      {
        success: true,
        id: created.id,
        message: "Thank you for reaching out. Your message has been received by the EKnowFX team.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/contact]", err);
    return NextResponse.json(
      { error: "Unable to save your message right now. Please contact us via WhatsApp or try again shortly." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const { error } = await requireAdminApi();
  if (error) return error;

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ data: messages });
}
