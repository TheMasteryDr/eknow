import { z } from "zod";

export const enrollmentSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(30),
  whatsappNumber: z.string().trim().min(7, "Please enter a valid WhatsApp number.").max(30),
  country: z.string().trim().min(2, "Please select or enter your country.").max(80),
  tradingExperience: z.enum([
    "Complete Beginner",
    "Less Than 1 Year",
    "1–3 Years (Seeking Consistency)",
    "3+ Years (Intermediate / Advanced)",
  ]),
  programmeId: z.string().optional().nullable(),
  programmeName: z.string().trim().min(2, "Please select a programme of interest.").max(150),
  preferredFormat: z.enum([
    "Online Live Sessions",
    "Physical Classroom",
    "Hybrid (Online + Physical)",
    "One-on-One Mentorship",
    "Flexible / Advise Me",
  ]),
  message: z.string().trim().max(1500).optional().default(""),
  consentToContact: z.literal(true, {
    errorMap: () => ({ message: "Please confirm your consent to be contacted regarding enrollment." }),
  }),
  sourcePage: z.string().max(150).optional().default("/enroll"),
  // Anti-spam honeypot field — must stay empty
  website: z.string().max(0, "Spam check failed.").optional().default(""),
});

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: z.string().trim().max(30).optional().default(""),
  subject: z.string().trim().min(3, "Please enter a subject.").max(160),
  message: z.string().trim().min(10, "Please provide a brief message (at least 10 characters).").max(2000),
  consentToContact: z.literal(true, {
    errorMap: () => ({ message: "Please confirm your consent so our team can respond." }),
  }),
  website: z.string().max(0, "Spam check failed.").optional().default(""),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  fullName: z.string().trim().max(120).optional().default(""),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: "Consent is required to subscribe to educational updates." }),
  }),
  source: z.string().max(60).optional().default("footer"),
  website: z.string().max(0, "Spam check failed.").optional().default(""),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid admin email."),
  password: z.string().min(6, "Enter your password."),
});

export const programmeAdminSchema = z.object({
  slug: z.string().trim().min(2).max(120),
  title: z.string().trim().min(3).max(160),
  tagline: z.string().trim().min(3).max(200),
  shortDescription: z.string().trim().min(10).max(500),
  fullDescription: z.string().trim().min(20),
  experienceLevel: z.string().trim().min(2).max(60),
  trainingFormat: z.string().trim().min(2).max(80),
  duration: z.string().trim().max(80).nullable().optional(),
  priceDisplay: z.string().trim().max(80).nullable().optional(),
  priceCurrency: z.string().trim().max(10).default("NGN"),
  enrollmentStatus: z.enum(["OPEN", "WAITLIST", "CLOSED", "BY_APPLICATION"]).default("OPEN"),
  learningOutcomes: z.array(z.string().trim().min(1)).default([]),
  curriculumModules: z
    .array(
      z.object({
        title: z.string(),
        summary: z.string(),
        topics: z.array(z.string()),
      })
    )
    .default([]),
  imageUrl: z.string().trim().nullable().optional(),
  featured: z.boolean().default(false),
  sortOrder: z.coerce.number().int().default(0),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  verificationStatus: z.enum(["VERIFIED", "PENDING_CONFIRMATION", "PROPOSED_DRAFT"]).default("PROPOSED_DRAFT"),
  verificationNote: z.string().trim().nullable().optional(),
  seoTitle: z.string().trim().nullable().optional(),
  seoDescription: z.string().trim().nullable().optional(),
});

export const marketAnalysisAdminSchema = z.object({
  slug: z.string().trim().min(2).max(150),
  title: z.string().trim().min(5).max(200),
  instrument: z.string().trim().min(3).max(30),
  timeframe: z.string().trim().min(2).max(40).default("H4 / Daily"),
  bias: z.string().trim().min(2).max(60),
  analystName: z.string().trim().min(2).max(100),
  summary: z.string().trim().min(10).max(500),
  explanation: z.string().trim().min(20),
  riskConsiderations: z.string().trim().min(10),
  keyLevels: z
    .object({
      resistance: z.array(z.string()).default([]),
      support: z.array(z.string()).default([]),
      invalidation: z.string().optional(),
    })
    .nullable()
    .optional(),
  chartImageUrl: z.string().trim().nullable().optional(),
  diagramPreset: z.string().trim().default("xauusd"),
  isSampleContent: z.boolean().default(true),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  seoTitle: z.string().trim().nullable().optional(),
  seoDescription: z.string().trim().nullable().optional(),
});

export const blogPostAdminSchema = z.object({
  slug: z.string().trim().min(2).max(160),
  title: z.string().trim().min(5).max(200),
  category: z.string().trim().min(2).max(80),
  excerpt: z.string().trim().min(10).max(500),
  content: z.string().trim().min(30),
  authorName: z.string().trim().min(2).max(100).default("EKnowFX Editorial Desk"),
  readTimeMinutes: z.coerce.number().int().min(1).max(60).default(6),
  coverImageUrl: z.string().trim().nullable().optional(),
  tags: z.array(z.string().trim().min(1)).default([]),
  featured: z.boolean().default(false),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  seoTitle: z.string().trim().nullable().optional(),
  seoDescription: z.string().trim().nullable().optional(),
});

export const teamMemberAdminSchema = z.object({
  slug: z.string().trim().min(2).max(120),
  name: z.string().trim().min(2).max(120),
  role: z.string().trim().min(2).max(120),
  branch: z.string().trim().max(100).nullable().optional(),
  shortBio: z.string().trim().min(5).max(400),
  fullBio: z.string().trim().min(10),
  expertise: z.array(z.string().trim().min(1)).default([]),
  imageUrl: z.string().trim().nullable().optional(),
  linkedinUrl: z.string().trim().nullable().optional(),
  twitterUrl: z.string().trim().nullable().optional(),
  instagramUrl: z.string().trim().nullable().optional(),
  telegramUrl: z.string().trim().nullable().optional(),
  featured: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  verificationStatus: z.enum(["VERIFIED", "PENDING_CONFIRMATION", "PROPOSED_DRAFT"]).default("PENDING_CONFIRMATION"),
  verificationNote: z.string().trim().nullable().optional(),
});

export const testimonialAdminSchema = z.object({
  studentName: z.string().trim().min(2).max(120),
  programmeName: z.string().trim().min(2).max(150),
  quote: z.string().trim().min(10).max(1200),
  videoUrl: z.string().trim().nullable().optional(),
  avatarUrl: z.string().trim().nullable().optional(),
  verifiedSource: z.string().trim().max(120).nullable().optional(),
  location: z.string().trim().max(100).nullable().optional(),
  featured: z.boolean().default(false),
  sortOrder: z.coerce.number().int().default(0),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
});

export const faqAdminSchema = z.object({
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(10),
  category: z.string().trim().min(2).max(60).default("General"),
  sortOrder: z.coerce.number().int().default(0),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("PUBLISHED"),
});

export const branchAdminSchema = z.object({
  slug: z.string().trim().min(2).max(100),
  name: z.string().trim().min(2).max(140),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  country: z.string().trim().min(2).max(80).default("Nigeria"),
  address: z.string().trim().min(5).max(400),
  phone: z.string().trim().max(40).nullable().optional(),
  email: z.string().trim().max(120).nullable().optional(),
  hours: z.string().trim().max(160).nullable().optional(),
  managerName: z.string().trim().max(120).nullable().optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  verificationStatus: z.enum(["VERIFIED", "PENDING_CONFIRMATION", "PROPOSED_DRAFT"]).default("PENDING_CONFIRMATION"),
  verificationNote: z.string().trim().nullable().optional(),
  sortOrder: z.coerce.number().int().default(0),
});

export const strategyAdminSchema = z.object({
  slug: z.string().trim().min(2).max(120),
  name: z.string().trim().min(3).max(140),
  subtitle: z.string().trim().min(3).max(200),
  diagramKey: z.enum(["zoning", "smc", "trend", "price-action"]).default("zoning"),
  shortDescription: z.string().trim().min(10).max(500),
  overview: z.string().trim().min(20),
  corePrinciples: z.array(z.string().trim().min(1)).default([]),
  marketConditions: z.string().trim().min(5),
  riskFramework: z.string().trim().min(10),
  keyTimeframes: z.array(z.string().trim().min(1)).default([]),
  sortOrder: z.coerce.number().int().default(0),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("PUBLISHED"),
  verificationStatus: z.enum(["VERIFIED", "PENDING_CONFIRMATION", "PROPOSED_DRAFT"]).default("VERIFIED"),
  seoTitle: z.string().trim().nullable().optional(),
  seoDescription: z.string().trim().nullable().optional(),
});

export const mediaAssetAdminSchema = z.object({
  title: z.string().trim().min(2).max(160),
  url: z.string().trim().min(1).max(600),
  altText: z.string().trim().min(2).max(240),
  category: z.string().trim().max(60).default("general"),
  mimeType: z.string().trim().max(80).nullable().optional(),
  notes: z.string().trim().max(500).nullable().optional(),
});

export const siteSettingsAdminSchema = z.object({
  siteName: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(3).max(200),
  companyDescription: z.string().trim().min(10).max(1000),
  primaryPhone: z.string().trim().min(5).max(40),
  secondaryPhone: z.string().trim().max(40).nullable().optional(),
  whatsappNumber: z.string().trim().min(5).max(30),
  whatsappDefaultMessage: z.string().trim().min(5).max(400),
  contactEmail: z.string().trim().email().max(150),
  telegramUrl: z.string().trim().max(240),
  youtubeUrl: z.string().trim().max(240).nullable().optional(),
  instagramUrl: z.string().trim().max(240).nullable().optional(),
  twitterUrl: z.string().trim().max(240).nullable().optional(),
  linkedinUrl: z.string().trim().max(240).nullable().optional(),
  announcementEnabled: z.boolean().default(false),
  announcementText: z.string().trim().max(260).nullable().optional(),
  announcementLink: z.string().trim().max(240).nullable().optional(),
  showVerifiedStats: z.boolean().default(false),
  verifiedStatsJson: z
    .array(
      z.object({
        label: z.string().trim().min(1),
        value: z.string().trim().min(1),
        note: z.string().trim().optional(),
      })
    )
    .nullable()
    .optional(),
  defaultSeoTitle: z.string().trim().min(5).max(160),
  defaultSeoDescription: z.string().trim().min(10).max(320),
  riskDisclaimer: z.string().trim().min(20).max(1200),
});
