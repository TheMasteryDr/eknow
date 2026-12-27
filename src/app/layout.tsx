import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/site-data";
import { PublicChrome } from "@/components/layout/PublicChrome";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://eknowfx.com";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.defaultSeoTitle,
      template: `%s | ${settings.siteName}`,
    },
    description: settings.defaultSeoDescription,
    keywords: [
      "Forex training in Nigeria",
      "Forex academy in Ibadan",
      "Forex mentorship in Nigeria",
      "Forex trading training",
      "Online forex education",
      "Smart Money Concepts training",
      "Gold trading education",
      "Forex training in Benin City",
      "EKnowFX",
    ],
    openGraph: {
      type: "website",
      locale: "en_NG",
      url: siteUrl,
      siteName: settings.siteName,
      title: settings.defaultSeoTitle,
      description: settings.defaultSeoDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: settings.defaultSeoTitle,
      description: settings.defaultSeoDescription,
    },
    alternates: {
      canonical: "/",
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: settings.siteName,
    url: siteUrl,
    description: settings.companyDescription,
    telephone: settings.primaryPhone,
    email: settings.contactEmail,
    sameAs: [
      settings.telegramUrl,
      settings.youtubeUrl,
      settings.instagramUrl,
      settings.twitterUrl,
      settings.linkedinUrl,
    ].filter(Boolean),
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#0F172A] antialiased selection:bg-[#3A4392] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#3A4392] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PublicChrome
          settings={{
            siteName: settings.siteName,
            companyDescription: settings.companyDescription,
            primaryPhone: settings.primaryPhone,
            whatsappNumber: settings.whatsappNumber,
            whatsappDefaultMessage: settings.whatsappDefaultMessage,
            contactEmail: settings.contactEmail,
            telegramUrl: settings.telegramUrl,
            youtubeUrl: settings.youtubeUrl,
            instagramUrl: settings.instagramUrl,
            twitterUrl: settings.twitterUrl,
            linkedinUrl: settings.linkedinUrl,
            announcementEnabled: settings.announcementEnabled,
            announcementText: settings.announcementText,
            announcementLink: settings.announcementLink,
            riskDisclaimer: settings.riskDisclaimer,
          }}
        >
          {children}
        </PublicChrome>
      </body>
    </html>
  );
}
