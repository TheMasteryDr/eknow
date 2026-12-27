"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Save } from "lucide-react";

interface SiteSettingsState {
  siteName: string;
  tagline: string;
  companyDescription: string;
  primaryPhone: string;
  secondaryPhone: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  contactEmail: string;
  telegramUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  announcementEnabled: boolean;
  announcementText: string;
  announcementLink: string;
  showVerifiedStats: boolean;
  verifiedStatsText: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  riskDisclaimer: string;
}

export default function AdminSettingsPage() {
  const [form, setForm] = useState<SiteSettingsState | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((json) => {
        const d = json.data;
        if (!d) return;
        setForm({
          siteName: d.siteName ?? "EKnowFX",
          tagline: d.tagline ?? "",
          companyDescription: d.companyDescription ?? "",
          primaryPhone: d.primaryPhone ?? "",
          secondaryPhone: d.secondaryPhone ?? "",
          whatsappNumber: d.whatsappNumber ?? "",
          whatsappDefaultMessage: d.whatsappDefaultMessage ?? "",
          contactEmail: d.contactEmail ?? "",
          telegramUrl: d.telegramUrl ?? "",
          youtubeUrl: d.youtubeUrl ?? "",
          instagramUrl: d.instagramUrl ?? "",
          twitterUrl: d.twitterUrl ?? "",
          linkedinUrl: d.linkedinUrl ?? "",
          announcementEnabled: Boolean(d.announcementEnabled),
          announcementText: d.announcementText ?? "",
          announcementLink: d.announcementLink ?? "",
          showVerifiedStats: Boolean(d.showVerifiedStats),
          verifiedStatsText: JSON.stringify(d.verifiedStatsJson ?? [], null, 2),
          defaultSeoTitle: d.defaultSeoTitle ?? "",
          defaultSeoDescription: d.defaultSeoDescription ?? "",
          riskDisclaimer: d.riskDisclaimer ?? "",
        });
      });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setSavedMsg(null);
    setErrorMsg(null);

    let parsedStats = null;
    try {
      parsedStats = form.verifiedStatsText.trim() ? JSON.parse(form.verifiedStatsText) : [];
    } catch {
      setErrorMsg("Homepage Verified Statistics must be valid JSON array.");
      setSaving(false);
      return;
    }

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteName: form.siteName,
          tagline: form.tagline,
          companyDescription: form.companyDescription,
          primaryPhone: form.primaryPhone,
          secondaryPhone: form.secondaryPhone || null,
          whatsappNumber: form.whatsappNumber,
          whatsappDefaultMessage: form.whatsappDefaultMessage,
          contactEmail: form.contactEmail,
          telegramUrl: form.telegramUrl,
          youtubeUrl: form.youtubeUrl || null,
          instagramUrl: form.instagramUrl || null,
          twitterUrl: form.twitterUrl || null,
          linkedinUrl: form.linkedinUrl || null,
          announcementEnabled: form.announcementEnabled,
          announcementText: form.announcementText || null,
          announcementLink: form.announcementLink || null,
          showVerifiedStats: form.showVerifiedStats,
          verifiedStatsJson: parsedStats,
          defaultSeoTitle: form.defaultSeoTitle,
          defaultSeoDescription: form.defaultSeoDescription,
          riskDisclaimer: form.riskDisclaimer,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Failed to save settings.");
      } else {
        setSavedMsg("Site settings updated successfully. Public pages reflect changes immediately.");
      }
    } catch {
      setErrorMsg("Network error saving settings.");
    } finally {
      setSaving(false);
    }
  }

  if (!form) {
    return (
      <div className="flex items-center justify-center py-20 text-sm text-slate-600">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Loading site settings...
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">Site Settings, Contacts &amp; SEO</h1>
          <p className="mt-1 text-sm text-slate-600">
            Configure verified contact details, WhatsApp numbers, social channels, announcement banners, homepage
            statistics, and global SEO metadata.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-[#3A4392] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2B3375] disabled:opacity-60 cursor-pointer"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Settings
        </button>
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-600">
          <CheckCircle2 className="h-4 w-4" />
          {savedMsg}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs text-red-700">
          {errorMsg}
        </div>
      )}

      {/* Identity & Contact */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-base font-semibold text-[#0F172A]">Brand &amp; Contact Channels</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-slate-700">Site Name</label>
            <input value={form.siteName} onChange={(e) => setForm({ ...form, siteName: e.target.value })} className="ek-input mt-1" />
          </div>
          <div>
            <label className="block text-xs text-slate-700">Primary Email</label>
            <input value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} className="ek-input mt-1" />
          </div>
          <div>
            <label className="block text-xs text-slate-700">Primary Phone (Display)</label>
            <input value={form.primaryPhone} onChange={(e) => setForm({ ...form, primaryPhone: e.target.value })} className="ek-input mt-1" />
          </div>
          <div>
            <label className="block text-xs text-slate-700">WhatsApp Number (Digits Only, e.g. 2348120476517)</label>
            <input value={form.whatsappNumber} onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })} className="ek-input mt-1 font-mono" />
          </div>
        </div>
        <div>
          <label className="block text-xs text-slate-700">Default Prefilled WhatsApp Message</label>
          <input value={form.whatsappDefaultMessage} onChange={(e) => setForm({ ...form, whatsappDefaultMessage: e.target.value })} className="ek-input mt-1" />
        </div>
        <div>
          <label className="block text-xs text-slate-700">Company Description</label>
          <textarea rows={3} value={form.companyDescription} onChange={(e) => setForm({ ...form, companyDescription: e.target.value })} className="ek-input mt-1" />
        </div>
      </div>

      {/* Social Media Links */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-base font-semibold text-[#0F172A]">Verified Social Channels</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-slate-700">Telegram URL</label>
            <input value={form.telegramUrl} onChange={(e) => setForm({ ...form, telegramUrl: e.target.value })} className="ek-input mt-1" />
          </div>
          <div>
            <label className="block text-xs text-slate-700">YouTube URL</label>
            <input value={form.youtubeUrl} onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })} className="ek-input mt-1" placeholder="https://www.youtube.com/@eknowfx" />
          </div>
          <div>
            <label className="block text-xs text-slate-700">Instagram URL</label>
            <input value={form.instagramUrl} onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })} className="ek-input mt-1" placeholder="Leave blank until confirmed" />
          </div>
          <div>
            <label className="block text-xs text-slate-700">X (Twitter) URL</label>
            <input value={form.twitterUrl} onChange={(e) => setForm({ ...form, twitterUrl: e.target.value })} className="ek-input mt-1" placeholder="Leave blank until confirmed" />
          </div>
        </div>
      </div>

      {/* Announcements & Homepage Statistics */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <h2 className="font-display text-base font-semibold text-[#0F172A]">Homepage Banner &amp; Verified Statistics</h2>

        <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={form.announcementEnabled}
            onChange={(e) => setForm({ ...form, announcementEnabled: e.target.checked })}
            className="h-4 w-4 accent-[#5E6AE8]"
          />
          Enable top announcement bar across public pages
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-slate-700">Announcement Text</label>
            <input value={form.announcementText} onChange={(e) => setForm({ ...form, announcementText: e.target.value })} className="ek-input mt-1" />
          </div>
          <div>
            <label className="block text-xs text-slate-700">Announcement Link</label>
            <input value={form.announcementLink} onChange={(e) => setForm({ ...form, announcementLink: e.target.value })} className="ek-input mt-1" placeholder="/enroll" />
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={form.showVerifiedStats}
              onChange={(e) => setForm({ ...form, showVerifiedStats: e.target.checked })}
              className="h-4 w-4 accent-[#5E6AE8]"
            />
            Display Verified Numerical Statistics on Homepage (keep unchecked to display non-numerical credibility pillars)
          </label>
          <label className="mt-3 block text-xs text-slate-700">Verified Statistics JSON</label>
          <textarea
            rows={5}
            value={form.verifiedStatsText}
            onChange={(e) => setForm({ ...form, verifiedStatsText: e.target.value })}
            className="ek-input mt-1 font-mono text-xs"
          />
        </div>
      </div>

      {/* SEO & Risk Disclaimer */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <h2 className="font-display text-base font-semibold text-[#0F172A]">Global SEO &amp; Compliance Disclaimer</h2>
        <div>
          <label className="block text-xs text-slate-700">Default SEO Title</label>
          <input value={form.defaultSeoTitle} onChange={(e) => setForm({ ...form, defaultSeoTitle: e.target.value })} className="ek-input mt-1" />
        </div>
        <div>
          <label className="block text-xs text-slate-700">Default SEO Description</label>
          <textarea rows={2} value={form.defaultSeoDescription} onChange={(e) => setForm({ ...form, defaultSeoDescription: e.target.value })} className="ek-input mt-1" />
        </div>
        <div>
          <label className="block text-xs text-slate-700">Trading Risk Disclaimer</label>
          <textarea rows={3} value={form.riskDisclaimer} onChange={(e) => setForm({ ...form, riskDisclaimer: e.target.value })} className="ek-input mt-1" />
        </div>
      </div>
    </form>
  );
}
