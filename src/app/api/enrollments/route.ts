import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enrollmentSchema } from "@/lib/validation";
import { requireAdminApi } from "@/lib/auth";
import { notifyNewEnrollment } from "@/lib/email";
import { escapeCsvCell } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = enrollmentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please review the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Resolve programmeId if provided and valid
    let validProgrammeId: string | null = null;
    if (data.programmeId) {
      const prog = await prisma.programme.findUnique({ where: { id: data.programmeId }, select: { id: true } });
      if (prog) validProgrammeId = prog.id;
    }

    const created = await prisma.enrollmentApplication.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        whatsappNumber: data.whatsappNumber,
        country: data.country,
        tradingExperience: data.tradingExperience,
        programmeId: validProgrammeId,
        programmeName: data.programmeName,
        preferredFormat: data.preferredFormat,
        message: data.message || null,
        consentToContact: data.consentToContact,
        sourcePage: data.sourcePage || "/enroll",
        leadStatus: "NEW",
      },
    });

    // Trigger non-blocking transactional notification when configured
    const emailResults = await notifyNewEnrollment({
      id: created.id,
      fullName: created.fullName,
      email: created.email,
      phone: created.phone,
      whatsappNumber: created.whatsappNumber,
      programmeName: created.programmeName,
      preferredFormat: created.preferredFormat,
      country: created.country,
    });

    return NextResponse.json(
      {
        success: true,
        id: created.id,
        createdAt: created.createdAt,
        emailDelivered: emailResults.some((r) => r.delivered),
        message: "Your enrollment inquiry has been saved and routed to the EKnowFX admissions desk.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/enrollments] Database save failed:", error);
    return NextResponse.json(
      {
        error:
          "We could not save your enrollment inquiry at this moment. Please try again or reach our admissions team directly via WhatsApp.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const { error } = await requireAdminApi();
  if (error) return error;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const format = searchParams.get("format");

  const where = status && status !== "ALL" ? { leadStatus: status as "NEW" | "CONTACTED" | "QUALIFIED" | "ENROLLED" | "ARCHIVED" } : {};

  const leads = await prisma.enrollmentApplication.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  if (format === "csv") {
    const headers = [
      "ID",
      "Created At",
      "Status",
      "Full Name",
      "Email",
      "Phone",
      "WhatsApp",
      "Country",
      "Experience",
      "Programme",
      "Preferred Format",
      "Message",
      "Internal Notes",
    ];
    const rows = leads.map((l) =>
      [
        l.id,
        l.createdAt.toISOString(),
        l.leadStatus,
        l.fullName,
        l.email,
        l.phone,
        l.whatsappNumber,
        l.country,
        l.tradingExperience,
        l.programmeName,
        l.preferredFormat,
        l.message ?? "",
        l.internalNotes ?? "",
      ]
        .map(escapeCsvCell)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\r\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="eknowfx-enrollments-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  return NextResponse.json({ data: leads });
}
