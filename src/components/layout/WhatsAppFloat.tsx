"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import { usePathname } from "next/navigation";

interface WhatsAppFloatProps {
  phoneNumber: string;
  defaultMessage: string;
}

export function WhatsAppFloat({ phoneNumber, defaultMessage }: WhatsAppFloatProps) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const href = buildWhatsAppUrl(phoneNumber, defaultMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with EKnowFX Admissions on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-lg border border-emerald-600/25 bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] shadow-[0_10px_30px_rgba(15,23,42,0.14)] transition-all hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-[0_14px_34px_rgba(15,23,42,0.18)]"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
