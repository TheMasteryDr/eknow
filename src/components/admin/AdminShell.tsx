"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Building2,
  Compass,
  ExternalLink,
  GraduationCap,
  HelpCircle,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LineChart,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Settings,
  Users,
  X,
} from "lucide-react";
import { EKnowLogo } from "@/components/brand/EKnowLogo";
import { cn } from "@/lib/utils";

interface AdminShellProps {
  user: { name: string; email: string; role: string };
  children: React.ReactNode;
}

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/enrollments", label: "Enrollments & Leads", icon: Inbox },
  { href: "/admin/content/programmes", label: "Programmes", icon: GraduationCap },
  { href: "/admin/content/strategies", label: "Strategies", icon: Compass },
  { href: "/admin/content/market-analysis", label: "Market Analysis", icon: LineChart },
  { href: "/admin/content/blog", label: "Blog Articles", icon: BookOpen },
  { href: "/admin/content/team", label: "Team & Mentors", icon: Users },
  { href: "/admin/content/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/content/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/admin/content/branches", label: "Branches", icon: Building2 },
  { href: "/admin/content/newsletter", label: "Newsletter", icon: Mail },
  { href: "/admin/content/contact-messages", label: "Contact Inbox", icon: Inbox },
  { href: "/admin/content/media", label: "Media Assets", icon: ImageIcon },
  { href: "/admin/settings", label: "Site Settings & SEO", icon: Settings },
];

export function AdminShell({ user, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#F5F7FC] p-4">
      <div>
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <Link href="/admin" onClick={() => setSidebarOpen(false)}>
            <EKnowLogo size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded p-1 text-slate-600 lg:hidden cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-4 space-y-1" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                  active
                    ? "bg-[#EEF1FB] text-[#0F172A] border border-[#3A4392]/25"
                    : "text-slate-600 hover:bg-[#EEF1FB] hover:text-[#3A4392]"
                )}
              >
                <Icon className="h-4 w-4 shrink-0 text-[#3A4392]" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 space-y-2 border-t border-slate-200 pt-4">
        <div className="px-2">
          <p className="truncate text-xs font-semibold text-[#0F172A]">{user.name}</p>
          <p className="truncate text-[11px] text-slate-500">{user.email}</p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="flex w-full items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-700 hover:bg-[#EEF1FB]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View Public Site
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-100 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-white text-[#0F172A]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{SidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 border-r border-slate-200 bg-[#F5F7FC]">{SidebarContent}</div>
          <div className="flex-1 bg-black/60" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-[#F8FAFF]/95 px-4 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-md border border-slate-200 p-1.5 text-slate-700 lg:hidden cursor-pointer"
              aria-label="Open admin menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#3A4392]">
              EKnowFX CMS &amp; Lead Console
            </span>
          </div>
          <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
            Role: {user.role}
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
