"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, Calculator, Compass, HelpCircle, Users } from "lucide-react";
import { EKnowLogo } from "@/components/brand/EKnowLogo";
import { cn } from "@/lib/utils";

interface NavbarProps {
  announcementEnabled?: boolean;
  announcementText?: string | null;
  announcementLink?: string | null;
}

const RESOURCE_LINKS = [
  {
    href: "/strategies",
    label: "Trading Strategies",
    description: "Zoning, Smart Money Concepts, Trend & Price Action",
    icon: Compass,
  },
  {
    href: "/tools/position-size-calculator",
    label: "Position Size Calculator",
    description: "Broker-configurable FX & Gold lot sizing",
    icon: Calculator,
  },
  {
    href: "/team",
    label: "Our Team",
    description: "Meet EKnowFX leadership & mentors",
    icon: Users,
  },
  {
    href: "/faqs",
    label: "FAQs",
    description: "Admissions, formats & risk disclosures",
    icon: HelpCircle,
  },
];

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academy", label: "Academy" },
  { href: "/strategies", label: "Strategies" },
];

export function Navbar({ announcementEnabled, announcementText, announcementLink }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setResourcesOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setResourcesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const isResourceActive = ["/tools", "/team", "/faqs"].some((p) => pathname.startsWith(p));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      {announcementEnabled && announcementText && (
        <div className="bg-[#3A4392] px-4 py-2 text-center text-xs text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-300" />
            <span>{announcementText}</span>
            {announcementLink && (
              <Link href={announcementLink} className="inline-flex items-center gap-0.5 font-semibold text-amber-200 hover:underline">
                Learn more
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        </div>
      )}

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="EKnowFX Home" className="shrink-0">
          <EKnowLogo size="sm" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#EEF1FB] text-[#3A4392] font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={resourcesOpen}
              aria-haspopup="true"
              onClick={() => setResourcesOpen((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer",
                isResourceActive || resourcesOpen
                  ? "bg-[#EEF1FB] text-[#3A4392] font-semibold"
                  : "text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]"
              )}
            >
              Resources
              <ChevronDown className={cn("h-4 w-4 transition-transform duration-150", resourcesOpen && "rotate-180")} />
            </button>

            {resourcesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-76 rounded-xl border border-slate-200 bg-white p-2 shadow-[0_20px_48px_rgba(15,23,42,0.12)]"
              >
                {RESOURCE_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-[#F5F7FC]"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#3A4392]/20 bg-[#EEF1FB] text-[#3A4392]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-[#0F172A]">{item.label}</span>
                        <span className="mt-0.5 block text-xs text-slate-500">{item.description}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className={cn(
              "rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
              pathname.startsWith("/contact")
                ? "bg-[#EEF1FB] text-[#3A4392] font-semibold"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]"
            )}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/tools/position-size-calculator"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-[#3A4392]"
          >
            Calculator
          </Link>
          <Link
            href="/enroll"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3A4392] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#2B3375]"
          >
            Get Started
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl space-y-1 px-4 py-4">
            {NAV_ITEMS.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "block rounded-lg px-3.5 py-2.5 text-sm font-medium",
                    active ? "bg-[#EEF1FB] text-[#3A4392] font-semibold" : "text-slate-700 hover:bg-slate-100"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div>
              <button
                type="button"
                aria-expanded={mobileResourcesOpen}
                onClick={() => setMobileResourcesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Resources
                <ChevronDown className={cn("h-4 w-4 transition-transform", mobileResourcesOpen && "rotate-180")} />
              </button>
              {mobileResourcesOpen && (
                <div className="mt-1 space-y-1 pl-4">
                  {RESOURCE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-lg px-3.5 py-2 text-sm text-slate-600 hover:bg-slate-100 hover:text-[#3A4392]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/contact" className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100">
              Contact
            </Link>

            <div className="pt-3">
              <Link
                href="/enroll"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#3A4392] px-4 py-3 text-sm font-semibold text-white hover:bg-[#2B3375]"
              >
                Get Started
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
