import { describe, it, expect } from "vitest";
import { enrollmentSchema, contactSchema, newsletterSchema } from "./validation";
import { escapeCsvCell, buildWhatsAppUrl } from "./utils";

describe("EKnowFX Validation & Security Helpers", () => {
  it("accepts a valid enrollment application payload", () => {
    const res = enrollmentSchema.safeParse({
      fullName: "Chidi Okafor",
      email: "chidi@example.com",
      phone: "+2348012345678",
      whatsappNumber: "+2348012345678",
      country: "Nigeria",
      tradingExperience: "Complete Beginner",
      programmeName: "Forex Foundations",
      preferredFormat: "Online Live Sessions",
      message: "Looking forward to structured guidance.",
      consentToContact: true,
      website: "",
    });
    expect(res.success).toBe(true);
  });

  it("rejects enrollment when honeypot spam field is populated", () => {
    const res = enrollmentSchema.safeParse({
      fullName: "Spam Bot",
      email: "bot@example.com",
      phone: "+2348012345678",
      whatsappNumber: "+2348012345678",
      country: "Nigeria",
      tradingExperience: "Complete Beginner",
      programmeName: "Forex Foundations",
      preferredFormat: "Online Live Sessions",
      consentToContact: true,
      website: "https://spam-link.example",
    });
    expect(res.success).toBe(false);
  });

  it("requires explicit consent for newsletter subscriptions and contact forms", () => {
    const nl = newsletterSchema.safeParse({
      email: "trader@example.com",
      consentGiven: false,
    });
    expect(nl.success).toBe(false);

    const ct = contactSchema.safeParse({
      fullName: "Amina Bello",
      email: "amina@example.com",
      subject: "Schedule Inquiry",
      message: "When is the next online cohort starting?",
      consentToContact: false,
    });
    expect(ct.success).toBe(false);
  });

  it("sanitizes CSV cells against spreadsheet formula injection", () => {
    expect(escapeCsvCell("=CMD|' /C calc'!A0")).toBe("'=CMD|' /C calc'!A0");
    expect(escapeCsvCell("+SUM(A1:A2)")).toBe("'+SUM(A1:A2)");
    expect(escapeCsvCell('Hello, "Trader"')).toBe('"Hello, ""Trader"""');
  });

  it("builds valid WhatsApp wa.me links with encoded messages", () => {
    const url = buildWhatsAppUrl("+234 812 047 6517", "Hello EKnowFX!");
    expect(url).toBe("https://wa.me/2348120476517?text=Hello%20EKnowFX!");
  });
});
