"use client";

import React, { useEffect, useState } from "react";
import { Download, Loader2, RefreshCw, Trash2 } from "lucide-react";

interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  country: string;
  tradingExperience: string;
  programmeName: string;
  preferredFormat: string;
  message: string | null;
  leadStatus: "NEW" | "CONTACTED" | "QUALIFIED" | "ENROLLED" | "ARCHIVED";
  internalNotes: string | null;
  createdAt: string;
}

const STATUSES: Lead["leadStatus"][] = ["NEW", "CONTACTED", "QUALIFIED", "ENROLLED", "ARCHIVED"];

export default function AdminEnrollmentsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

  async function loadLeads(filter = statusFilter) {
    setLoading(true);
    try {
      const res = await fetch(`/api/enrollments?status=${filter}`);
      const json = await res.json();
      setLeads(json.data ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLeads(statusFilter);
  }, [statusFilter]);

  async function updateLead(id: string, patch: { leadStatus?: Lead["leadStatus"]; internalNotes?: string }) {
    setSavingId(id);
    try {
      const res = await fetch(`/api/enrollments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (res.ok) {
        const json = await res.json();
        setLeads((prev) => prev.map((l) => (l.id === id ? json.data : l)));
      }
    } finally {
      setSavingId(null);
    }
  }

  async function deleteLead(id: string) {
    if (!confirm("Delete this enrollment application permanently?")) return;
    const res = await fetch(`/api/enrollments/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">Enrollment Applications &amp; Leads</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track prospective students, update admissions status, record notes, and export to CSV.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => loadLeads()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:text-[#3A4392] cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          <a
            href={`/api/enrollments?format=csv&status=${statusFilter}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3A4392] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2B3375]"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </a>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {["ALL", ...STATUSES].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={
              statusFilter === st
                ? "rounded-lg border border-[#3A4392] bg-[#EEF1FB] px-3 py-1.5 font-mono text-xs font-semibold text-[#0F172A] cursor-pointer"
                : "rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-600 hover:text-[#3A4392] cursor-pointer"
            }
          >
            {st}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm text-slate-600">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Loading enrollment applications...
        </div>
      ) : leads.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No applications match the selected filter.
        </div>
      ) : (
        <div className="space-y-4">
          {leads.map((lead) => (
            <div key={lead.id} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-base font-bold text-[#0F172A]">{lead.fullName}</h2>
                    <span className="rounded bg-[#EEF1FB] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#3A4392]">
                      {lead.programmeName}
                    </span>
                    <span className="text-xs text-slate-500">
                      {new Date(lead.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    {lead.email} · Phone: {lead.phone} · WhatsApp: {lead.whatsappNumber} · {lead.country}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Experience: <strong className="text-[#0F172A]">{lead.tradingExperience}</strong> · Format:{" "}
                    <strong className="text-[#0F172A]">{lead.preferredFormat}</strong>
                  </p>
                  {lead.message && (
                    <p className="mt-2 rounded-lg border border-slate-100 bg-[#F5F7FC] p-3 text-xs text-slate-700">
                      {lead.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    aria-label={`Status for ${lead.fullName}`}
                    value={lead.leadStatus}
                    disabled={savingId === lead.id}
                    onChange={(e) => updateLead(lead.id, { leadStatus: e.target.value as Lead["leadStatus"] })}
                    className="ek-input w-36 py-1.5 text-xs"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => deleteLead(lead.id)}
                    aria-label={`Delete ${lead.fullName}`}
                    className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Internal Notes */}
              <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-3 sm:flex-row">
                <input
                  type="text"
                  placeholder="Add admissions follow-up note..."
                  value={notesDraft[lead.id] ?? lead.internalNotes ?? ""}
                  onChange={(e) => setNotesDraft((prev) => ({ ...prev, [lead.id]: e.target.value }))}
                  className="ek-input py-1.5 text-xs"
                />
                <button
                  type="button"
                  disabled={savingId === lead.id}
                  onClick={() =>
                    updateLead(lead.id, { internalNotes: notesDraft[lead.id] ?? lead.internalNotes ?? "" })
                  }
                  className="shrink-0 rounded-lg border border-[#3A4392]/30 bg-[#EEF1FB] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#3A4392] cursor-pointer"
                >
                  Save Note
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
