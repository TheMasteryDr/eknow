"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFloat } from "./WhatsAppFloat";

interface PublicChromeProps {
  children: React.ReactNode;
  settings: {
    siteName: string;
    companyDescription: string;
    primaryPhone: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    contactEmail: string;
    telegramUrl: string;
    youtubeUrl?: string | null;
    instagramUrl?: string | null;
    twitterUrl?: string | null;
    linkedinUrl?: string | null;
    announcementEnabled: boolean;
    announcementText?: string | null;
    announcementLink?: string | null;
    riskDisclaimer: string;
  };
}

export function PublicChrome({ children, settings }: PublicChromeProps) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar
        announcementEnabled={settings.announcementEnabled}
        announcementText={settings.announcementText}
        announcementLink={settings.announcementLink}
      />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} />
      <WhatsAppFloat
        phoneNumber={settings.whatsappNumber}
        defaultMessage={settings.whatsappDefaultMessage}
      />
    </div>
  );
}
