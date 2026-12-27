"use client";

import React, { useEffect, useState, use } from "react";
import { CheckCircle2, Edit3, Loader2, Plus, Trash2, X } from "lucide-react";
import { slugify } from "@/lib/utils";

interface FieldDef {
  key: string;
  label: string;
  type: "text" | "textarea" | "select" | "checkbox" | "number" | "array";
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

interface ResourceConfig {
  title: string;
  description: string;
  canCreate: boolean;
  displayTitleKey: string;
  displaySubKey?: string;
  hasStatus?: boolean;
  fields: FieldDef[];
}

const RESOURCE_CONFIGS: Record<string, ResourceConfig> = {
  programmes: {
    title: "Training Programmes",
    description: "Manage academy programmes, pricing, duration, enrollment availability, and draft/published state.",
    canCreate: true,
    displayTitleKey: "title",
    displaySubKey: "experienceLevel",
    hasStatus: true,
    fields: [
      { key: "title", label: "Programme Title", type: "text", required: true },
      { key: "slug", label: "URL Slug", type: "text", required: true },
      { key: "tagline", label: "Tagline", type: "text", required: true },
      { key: "experienceLevel", label: "Experience Level", type: "text", required: true, placeholder: "Beginner / Intermediate / Advanced" },
      { key: "trainingFormat", label: "Training Format", type: "text", required: true, placeholder: "Online Live / Physical / Hybrid" },
      { key: "duration", label: "Duration (leave blank if unconfirmed)", type: "text" },
      { key: "priceDisplay", label: "Tuition Price Display (leave blank if unconfirmed)", type: "text", placeholder: "e.g., NGN 150,000" },
      { key: "enrollmentStatus", label: "Enrollment Availability", type: "select", options: ["OPEN", "WAITLIST", "CLOSED", "BY_APPLICATION"] },
      { key: "status", label: "Publication State", type: "select", options: ["DRAFT", "PUBLISHED"] },
      { key: "shortDescription", label: "Short Description", type: "textarea", required: true },
      { key: "fullDescription", label: "Full Programme Overview", type: "textarea", required: true },
      { key: "learningOutcomes", label: "Learning Outcomes (one per line)", type: "array" },
      { key: "sortOrder", label: "Sort Order", type: "number" },
    ],
  },
  strategies: {
    title: "Trading Strategies & Frameworks",
    description: "Manage educational framework guides and chart schematic keys.",
    canCreate: true,
    displayTitleKey: "name",
    displaySubKey: "diagramKey",
    hasStatus: true,
    fields: [
      { key: "name", label: "Framework Name", type: "text", required: true },
      { key: "slug", label: "URL Slug", type: "text", required: true },
      { key: "subtitle", label: "Subtitle", type: "text", required: true },
      { key: "diagramKey", label: "Diagram Schematic", type: "select", options: ["zoning", "smc", "trend", "price-action"] },
      { key: "status", label: "Publication State", type: "select", options: ["DRAFT", "PUBLISHED"] },
      { key: "shortDescription", label: "Short Description", type: "textarea", required: true },
      { key: "overview", label: "Full Overview", type: "textarea", required: true },
      { key: "corePrinciples", label: "Core Principles (one per line)", type: "array" },
      { key: "marketConditions", label: "Market Conditions", type: "textarea", required: true },
      { key: "riskFramework", label: "Risk Management Framework", type: "textarea", required: true },
      { key: "keyTimeframes", label: "Key Timeframes (one per line)", type: "array" },
    ],
  },
  "market-analysis": {
    title: "Market Analysis Outlooks",
    description: "Publish and update educational market breakdowns for XAUUSD, EURUSD, GBPUSD, USDJPY, and other instruments.",
    canCreate: true,
    displayTitleKey: "title",
    displaySubKey: "instrument",
    hasStatus: true,
    fields: [
      { key: "title", label: "Analysis Title", type: "text", required: true },
      { key: "slug", label: "URL Slug", type: "text", required: true },
      { key: "instrument", label: "Instrument", type: "text", required: true, placeholder: "XAUUSD, EURUSD, GBPUSD, USDJPY" },
      { key: "timeframe", label: "Timeframe", type: "text", required: true, placeholder: "H4 / Daily" },
      { key: "bias", label: "Market Outlook / Structural Bias", type: "text", required: true },
      { key: "analystName", label: "Analyst Name", type: "text", required: true },
      { key: "chartImageUrl", label: "Chart Image URL (optional)", type: "text" },
      { key: "diagramPreset", label: "Fallback Chart Diagram", type: "select", options: ["xauusd", "eurusd", "gbpusd", "usdjpy"] },
      { key: "isSampleContent", label: "Mark as Illustrative Sample Content", type: "checkbox" },
      { key: "status", label: "Publication State", type: "select", options: ["DRAFT", "PUBLISHED"] },
      { key: "summary", label: "Executive Summary", type: "textarea", required: true },
      { key: "explanation", label: "Educational Explanation", type: "textarea", required: true },
      { key: "riskConsiderations", label: "Risk Considerations", type: "textarea", required: true },
    ],
  },
  blog: {
    title: "Educational Articles & Blog",
    description: "Create, edit, draft, and publish original forex trading education guides.",
    canCreate: true,
    displayTitleKey: "title",
    displaySubKey: "category",
    hasStatus: true,
    fields: [
      { key: "title", label: "Article Title", type: "text", required: true },
      { key: "slug", label: "URL Slug", type: "text", required: true },
      { key: "category", label: "Category", type: "text", required: true },
      { key: "authorName", label: "Author Name", type: "text", required: true },
      { key: "readTimeMinutes", label: "Read Time (Minutes)", type: "number" },
      { key: "status", label: "Publication State", type: "select", options: ["DRAFT", "PUBLISHED"] },
      { key: "excerpt", label: "Excerpt", type: "textarea", required: true },
      { key: "content", label: "Article Content (Markdown headings ## supported)", type: "textarea", required: true },
      { key: "tags", label: "Tags (one per line)", type: "array" },
    ],
  },
  team: {
    title: "Team Members & Mentors",
    description: "Update verified portraits, roles, biographies, expertise, and social links.",
    canCreate: true,
    displayTitleKey: "name",
    displaySubKey: "role",
    hasStatus: true,
    fields: [
      { key: "name", label: "Full Name", type: "text", required: true },
      { key: "slug", label: "URL Slug", type: "text", required: true },
      { key: "role", label: "Role / Title", type: "text", required: true },
      { key: "branch", label: "Department / Branch", type: "text" },
      { key: "imageUrl", label: "Portrait Image URL (official photo only)", type: "text" },
      { key: "verificationStatus", label: "Verification Status", type: "select", options: ["VERIFIED", "PENDING_CONFIRMATION", "PROPOSED_DRAFT"] },
      { key: "status", label: "Publication State", type: "select", options: ["DRAFT", "PUBLISHED"] },
      { key: "shortBio", label: "Short Biography", type: "textarea", required: true },
      { key: "fullBio", label: "Full Biography", type: "textarea", required: true },
      { key: "expertise", label: "Areas of Expertise (one per line)", type: "array" },
      { key: "linkedinUrl", label: "LinkedIn URL", type: "text" },
      { key: "twitterUrl", label: "X / Twitter URL", type: "text" },
      { key: "sortOrder", label: "Sort Order", type: "number" },
    ],
  },
  testimonials: {
    title: "Student Testimonials",
    description: "Approve verified student reviews. Only PUBLISHED entries appear on the public homepage.",
    canCreate: true,
    displayTitleKey: "studentName",
    displaySubKey: "programmeName",
    hasStatus: true,
    fields: [
      { key: "studentName", label: "Student Name", type: "text", required: true },
      { key: "programmeName", label: "Programme Attended", type: "text", required: true },
      { key: "verifiedSource", label: "Verified Source (e.g., Signed Form, Google Review)", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "videoUrl", label: "Video Testimonial URL (optional)", type: "text" },
      { key: "avatarUrl", label: "Student Photo URL (with permission)", type: "text" },
      { key: "status", label: "Publication State", type: "select", options: ["DRAFT", "PUBLISHED"] },
      { key: "quote", label: "Verified Student Quote", type: "textarea", required: true },
    ],
  },
  faqs: {
    title: "Frequently Asked Questions",
    description: "Manage public FAQ accordion entries and display order.",
    canCreate: true,
    displayTitleKey: "question",
    displaySubKey: "category",
    hasStatus: true,
    fields: [
      { key: "question", label: "Question", type: "text", required: true },
      { key: "category", label: "Category", type: "text", required: true },
      { key: "sortOrder", label: "Sort Order", type: "number" },
      { key: "status", label: "Publication State", type: "select", options: ["DRAFT", "PUBLISHED"] },
      { key: "answer", label: "Answer", type: "textarea", required: true },
    ],
  },
  branches: {
    title: "Branch Locations",
    description: "Confirm and publish physical training centres (Ibadan, Benin City, or new branches).",
    canCreate: true,
    displayTitleKey: "name",
    displaySubKey: "city",
    hasStatus: true,
    fields: [
      { key: "name", label: "Branch Name", type: "text", required: true },
      { key: "slug", label: "Slug", type: "text", required: true },
      { key: "city", label: "City", type: "text", required: true },
      { key: "state", label: "State", type: "text", required: true },
      { key: "country", label: "Country", type: "text", required: true },
      { key: "address", label: "Street Address", type: "textarea", required: true },
      { key: "phone", label: "Phone", type: "text" },
      { key: "hours", label: "Operating Hours", type: "text" },
      { key: "managerName", label: "Branch Manager", type: "text" },
      { key: "verificationStatus", label: "Verification Status", type: "select", options: ["VERIFIED", "PENDING_CONFIRMATION", "PROPOSED_DRAFT"] },
      { key: "status", label: "Publication State", type: "select", options: ["DRAFT", "PUBLISHED"] },
    ],
  },
  media: {
    title: "Media Assets Library",
    description: "Catalog brand logos, mentor portraits, classroom photography, and market analysis charts.",
    canCreate: true,
    displayTitleKey: "title",
    displaySubKey: "category",
    hasStatus: false,
    fields: [
      { key: "title", label: "Asset Title", type: "text", required: true },
      { key: "url", label: "Asset URL (/images/... or https://...)", type: "text", required: true },
      { key: "altText", label: "Accessible Alt Text", type: "text", required: true },
      { key: "category", label: "Category", type: "select", options: ["brand", "team", "academy", "analysis", "blog", "general"] },
      { key: "notes", label: "Usage Notes", type: "textarea" },
    ],
  },
  newsletter: {
    title: "Newsletter Subscribers",
    description: "View opt-in subscribers and manage subscription status.",
    canCreate: false,
    displayTitleKey: "email",
    displaySubKey: "source",
    hasStatus: false,
    fields: [],
  },
  "contact-messages": {
    title: "Contact Form Inbox",
    description: "Review general inquiries submitted via /contact and mark them resolved.",
    canCreate: false,
    displayTitleKey: "subject",
    displaySubKey: "email",
    hasStatus: false,
    fields: [],
  },
};

export default function AdminContentSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = use(params);
  const config = RESOURCE_CONFIGS[section];

  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function loadItems() {
    if (!config) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/${section}`);
      const json = await res.json();
      setItems(json.data ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, [section]);

  if (!config) {
    return <div className="text-sm text-red-600">Unknown admin content section: {section}</div>;
  }

  function openCreate() {
    setEditingId(null);
    const defaults: Record<string, unknown> = {};
    for (const f of config.fields) {
      if (f.type === "select" && f.options) defaults[f.key] = f.options[0];
      else if (f.type === "checkbox") defaults[f.key] = false;
      else if (f.type === "number") defaults[f.key] = 0;
      else defaults[f.key] = "";
    }
    setFormValues(defaults);
    setErrorMsg(null);
    setModalOpen(true);
  }

  function openEdit(item: Record<string, unknown>) {
    setEditingId(String(item.id));
    const vals: Record<string, unknown> = {};
    for (const f of config.fields) {
      const raw = item[f.key];
      if (f.type === "array") {
        vals[f.key] = Array.isArray(raw) ? raw.join("\n") : "";
      } else if (f.type === "checkbox") {
        vals[f.key] = Boolean(raw);
      } else {
        vals[f.key] = raw ?? "";
      }
    }
    setFormValues(vals);
    setErrorMsg(null);
    setModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);

    const payload: Record<string, unknown> = {};
    for (const f of config.fields) {
      const val = formValues[f.key];
      if (f.type === "array") {
        payload[f.key] = String(val ?? "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      } else if (f.type === "number") {
        payload[f.key] = Number(val) || 0;
      } else if (f.type === "checkbox") {
        payload[f.key] = Boolean(val);
      } else {
        const str = String(val ?? "").trim();
        payload[f.key] = str === "" && !f.required ? null : str;
      }
    }

    // Auto-generate slug if empty
    if ("slug" in payload && !payload.slug) {
      const sourceTitle = String(payload.title || payload.name || "");
      if (sourceTitle) payload.slug = slugify(sourceTitle);
    }

    try {
      const url = editingId ? `/api/admin/${section}/${editingId}` : `/api/admin/${section}`;
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || "Validation failed. Check required fields.");
        setSaving(false);
        return;
      }
      setModalOpen(false);
      setToast(editingId ? "Changes saved successfully." : "New entry created successfully.");
      setTimeout(() => setToast(null), 3500);
      await loadItems();
    } catch {
      setErrorMsg("Network error saving entry.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(item: Record<string, unknown>) {
    const nextStatus = item.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    const res = await fetch(`/api/admin/${section}/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, status: nextStatus } : it)));
    }
  }

  async function toggleSpecialFlag(item: Record<string, unknown>, field: string, nextVal: boolean) {
    const res = await fetch(`/api/admin/${section}/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: nextVal }),
    });
    if (res.ok) {
      setItems((prev) => prev.map((it) => (it.id === item.id ? { ...it, [field]: nextVal } : it)));
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Permanently delete this record?")) return;
    const res = await fetch(`/api/admin/${section}/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((it) => it.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">{config.title}</h1>
          <p className="mt-1 text-sm text-slate-600">{config.description}</p>
        </div>
        {config.canCreate && (
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3A4392] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2B3375] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add New
          </button>
        )}
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-600">
          <CheckCircle2 className="h-4 w-4" />
          {toast}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm text-slate-600">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Loading {config.title.toLowerCase()}...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No records found yet.
        </div>
      ) : (
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {items.map((item) => {
            const id = String(item.id);
            const title = String(item[config.displayTitleKey] ?? "Untitled");
            const sub = config.displaySubKey ? String(item[config.displaySubKey] ?? "") : "";

            return (
              <div key={id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-display text-sm font-semibold text-[#0F172A]">{title}</p>
                    {sub && (
                      <span className="rounded bg-[#EEF1FB] px-2 py-0.5 font-mono text-[10px] text-[#3A4392]">
                        {sub}
                      </span>
                    )}
                    {config.hasStatus && (
                      <span
                        className={
                          item.status === "PUBLISHED"
                            ? "rounded bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600"
                            : "rounded bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#3A4392]"
                        }
                      >
                        {String(item.status)}
                      </span>
                    )}
                    {section === "newsletter" && (
                      <span
                        className={
                          item.subscribed
                            ? "rounded bg-emerald-100 px-2 py-0.5 font-mono text-[10px] text-emerald-600"
                            : "rounded bg-red-100 px-2 py-0.5 font-mono text-[10px] text-red-600"
                        }
                      >
                        {item.subscribed ? "SUBSCRIBED" : "UNSUBSCRIBED"}
                      </span>
                    )}
                    {section === "contact-messages" && (
                      <span
                        className={
                          item.resolved
                            ? "rounded bg-emerald-100 px-2 py-0.5 font-mono text-[10px] text-emerald-600"
                            : "rounded bg-amber-100 px-2 py-0.5 font-mono text-[10px] text-[#3A4392]"
                        }
                      >
                        {item.resolved ? "RESOLVED" : "OPEN"}
                      </span>
                    )}
                  </div>
                  {section === "contact-messages" && (
                    <p className="mt-1 text-xs text-slate-600">
                      From {String(item.fullName)} ({String(item.email)}): {String(item.message)}
                    </p>
                  )}
                  {section === "media" && (
                    <p className="mt-1 font-mono text-[11px] text-slate-500">{String(item.url)}</p>
                  )}
                  {Boolean(item.verificationNote) && (
                    <p className="mt-1 text-[11px] text-[#3A4392]">Note: {String(item.verificationNote)}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {config.hasStatus && (
                    <button
                      type="button"
                      onClick={() => toggleStatus(item)}
                      className="rounded-md border border-slate-300 bg-[#F5F7FC] px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:border-[#3A4392] cursor-pointer"
                    >
                      {item.status === "PUBLISHED" ? "Move to Draft" : "Publish"}
                    </button>
                  )}
                  {section === "newsletter" && (
                    <button
                      type="button"
                      onClick={() => toggleSpecialFlag(item, "subscribed", !Boolean(item.subscribed))}
                      className="rounded-md border border-slate-300 bg-[#F5F7FC] px-2.5 py-1.5 text-[11px] text-slate-700 cursor-pointer"
                    >
                      {item.subscribed ? "Unsubscribe" : "Re-subscribe"}
                    </button>
                  )}
                  {section === "contact-messages" && (
                    <button
                      type="button"
                      onClick={() => toggleSpecialFlag(item, "resolved", !Boolean(item.resolved))}
                      className="rounded-md border border-slate-300 bg-[#F5F7FC] px-2.5 py-1.5 text-[11px] text-slate-700 cursor-pointer"
                    >
                      {item.resolved ? "Reopen" : "Mark Resolved"}
                    </button>
                  )}
                  {config.fields.length > 0 && (
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="rounded-md border border-[#3A4392]/25 bg-[#EEF1FB] p-1.5 text-[#3A4392] hover:text-[#3A4392] cursor-pointer"
                      aria-label={`Edit ${title}`}
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(id)}
                    className="rounded-md border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100 cursor-pointer"
                    aria-label={`Delete ${title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                {editingId ? `Edit ${config.title}` : `Create ${config.title}`}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded p-1 text-slate-600 hover:text-[#3A4392] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {errorMsg && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {errorMsg}
                </div>
              )}

              {config.fields.map((field) => (
                <div key={field.key}>
                  {field.type === "checkbox" ? (
                    <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(formValues[field.key])}
                        onChange={(e) => setFormValues({ ...formValues, [field.key]: e.target.checked })}
                        className="h-4 w-4 accent-[#5E6AE8]"
                      />
                      {field.label}
                    </label>
                  ) : (
                    <>
                      <label className="block text-xs font-medium text-slate-700">
                        {field.label} {field.required && <span className="text-red-600">*</span>}
                      </label>
                      {field.type === "textarea" || field.type === "array" ? (
                        <textarea
                          rows={field.key === "content" || field.key === "fullDescription" ? 6 : 3}
                          required={field.required}
                          placeholder={field.placeholder}
                          value={String(formValues[field.key] ?? "")}
                          onChange={(e) => setFormValues({ ...formValues, [field.key]: e.target.value })}
                          className="ek-input mt-1 text-xs"
                        />
                      ) : field.type === "select" ? (
                        <select
                          value={String(formValues[field.key] ?? "")}
                          onChange={(e) => setFormValues({ ...formValues, [field.key]: e.target.value })}
                          className="ek-input mt-1 text-xs"
                        >
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={field.type}
                          required={field.required}
                          placeholder={field.placeholder}
                          value={String(formValues[field.key] ?? "")}
                          onChange={(e) => setFormValues({ ...formValues, [field.key]: e.target.value })}
                          className="ek-input mt-1 text-xs"
                        />
                      )}
                    </>
                  )}
                </div>
              ))}

              <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs text-slate-700 hover:text-[#3A4392] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3A4392] px-5 py-2 text-xs font-semibold text-white hover:bg-[#2B3375] disabled:opacity-60 cursor-pointer"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {editingId ? "Save Changes" : "Create Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
