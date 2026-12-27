"use client";

import React, { useState } from "react";
import Link from "next/link";
import { EKnowLogo } from "@/components/brand/EKnowLogo";
import { buildWhatsAppUrl } from "@/lib/utils";
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Send, AlertTriangle } from "lucide-react";

interface FooterProps {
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
    riskDisclaimer: string;
  };
}

export function Footer({ settings }: FooterProps) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !consent) {
      setStatus("error");
      setFeedback("Please enter a valid email address and confirm consent.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          consentGiven: true,
          source: "footer",
          website: "",
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(json.error || "Subscription failed. Please verify your email.");
        return;
      }
      setStatus("success");
      setFeedback(json.message || "Subscribed to EKnowFX updates.");
      setEmail("");
      setConsent(false);
    } catch {
      setStatus("error");
      setFeedback("Network error while subscribing. Please try again.");
    }
  }

  const currentYear = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappDefaultMessage);

  return (
    <footer className="border-t border-white/10 bg-[#070A13] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="min-w-0 lg:col-span-4 space-y-5">
            <EKnowLogo showSubtext size="md" inverted />
            <p className="text-sm leading-relaxed text-slate-400">{settings.companyDescription}</p>

            {/* Newsletter Signup */}
            <div className="rounded-xl border border-white/12 bg-[#0E1322] p-4">
              <p className="font-display text-sm font-semibold text-white">Cohort &amp; Academy Updates</p>
              <p className="mt-1 text-xs text-slate-400">
                Get cohort dates and structured trading resources by email.
              </p>
              <form onSubmit={handleSubscribe} className="mt-3 space-y-2.5" noValidate>
                <div className="flex gap-2">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="min-w-0 flex-1 rounded-lg border border-white/15 bg-[#070A13] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#8E98FF] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#3A4392] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4E59BE] disabled:opacity-60 cursor-pointer"
                  >
                    {status === "submitting" ? "..." : "Join"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <label className="flex items-start gap-2 text-[11px] leading-snug text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-3.5 w-3.5 rounded border-white/25 accent-[#5E6AE8]"
                  />
                  <span>I consent to receive educational emails from EKnowFX. Unsubscribe anytime.</span>
                </label>

                {status === "success" && (
                  <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    {feedback}
                  </p>
                )}
                {status === "error" && <p className="text-xs text-red-400">{feedback}</p>}
              </form>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#9AA5FF]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About EKnowFX" },
                { href: "/team", label: "Leadership & Team" },
                { href: "/contact", label: "Contact" },
                { href: "/enroll", label: "Start Enrollment" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academy Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#9AA5FF]">
              Academy &amp; Frameworks
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/academy", label: "All Training Programmes" },
                { href: "/academy/complete-forex-training", label: "Complete Forex Training" },
                { href: "/academy/live-trading-market-analysis", label: "Live Trading & Market Analysis" },
                { href: "/academy/one-on-one-mentorship", label: "Personalised One-on-One Mentorship" },
                { href: "/strategies", label: "Our Trading Frameworks" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#9AA5FF]">
                Trading Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { href: "/tools/position-size-calculator", label: "Position Size Calculator" },
                  { href: "/tools", label: "Trading Tools" },
                  { href: "/faqs", label: "Frequently Asked Questions" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#9AA5FF]">
                Direct Channels
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-200 hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    <span>WhatsApp: {settings.primaryPhone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="inline-flex items-center gap-2 text-slate-200 hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#9AA5FF]" />
                    <span>{settings.contactEmail}</span>
                  </a>
                </li>
                {settings.telegramUrl && (
                  <li>
                    <a
                      href={settings.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-slate-200 hover:text-white"
                    >
                      <Send className="h-4 w-4 text-[#9AA5FF]" />
                      <span>Official Telegram Channel</span>
                    </a>
                  </li>
                )}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {settings.telegramUrl && (
                  <a
                    href={settings.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-white/15 bg-[#0E1322] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-[#8E98FF] hover:text-white"
                  >
                    Telegram
                  </a>
                )}
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-white/15 bg-[#0E1322] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-[#8E98FF] hover:text-white"
                  >
                    Instagram
                  </a>
                )}
                {settings.youtubeUrl && (
                  <a
                    href={settings.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-white/15 bg-[#0E1322] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-[#8E98FF] hover:text-white"
                  >
                    YouTube
                  </a>
                )}
                {settings.twitterUrl && (
                  <a
                    href={settings.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-white/15 bg-[#0E1322] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-[#8E98FF] hover:text-white"
                  >
                    X (Twitter)
                  </a>
                )}
                {settings.linkedinUrl && (
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-white/15 bg-[#0E1322] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-[#8E98FF] hover:text-white"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Risk Disclaimer */}
        <div className="mt-10 rounded-xl border border-white/12 bg-[#0E1322] p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <div className="text-xs leading-relaxed text-slate-400">
              <span className="font-semibold text-amber-300">Trading Risk Disclaimer: </span>
              {settings.riskDisclaimer}{" "}
              <Link href="/risk-disclaimer" className="font-medium text-[#9AA5FF] underline underline-offset-4 hover:text-white">
                Read full risk disclosure
              </Link>
              .
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {currentYear} {settings.siteName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-of-use" className="hover:text-white">
              Terms of Use
            </Link>
            <Link href="/risk-disclaimer" className="hover:text-white">
              Risk Disclaimer
            </Link>
            <Link href="/admin" className="hover:text-[#9AA5FF]">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
