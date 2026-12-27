"use client";

import React, { useState } from "react";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/utils";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";

interface ProgrammeOption {
  id: string;
  slug: string;
  title: string;
  experienceLevel: string;
}

interface EnrollmentFormProps {
  programmes: ProgrammeOption[];
  initialProgrammeSlug?: string;
  whatsappNumber: string;
  sourcePage?: string;
}

const EXPERIENCE_LEVELS = [
  "Complete Beginner",
  "Less Than 1 Year",
  "1–3 Years (Seeking Consistency)",
  "3+ Years (Intermediate / Advanced)",
] as const;

const FORMAT_OPTIONS = [
  "Online Live Sessions",
  "Physical Classroom",
  "Hybrid (Online + Physical)",
  "One-on-One Mentorship",
  "Flexible / Advise Me",
] as const;

export function EnrollmentForm({
  programmes,
  initialProgrammeSlug,
  whatsappNumber,
  sourcePage = "/enroll",
}: EnrollmentFormProps) {
  const preselected = programmes.find((p) => p.slug === initialProgrammeSlug) ?? programmes[0];

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsappInput, setWhatsappInput] = useState("");
  const [country, setCountry] = useState("Nigeria");
  const [tradingExperience, setTradingExperience] = useState<string>(EXPERIENCE_LEVELS[0]);
  const [selectedProgrammeId, setSelectedProgrammeId] = useState<string>(preselected?.id ?? "");
  const [selectedProgrammeName, setSelectedProgrammeName] = useState<string>(
    preselected?.title ?? "General Mentorship Consultation"
  );
  const [preferredFormat, setPreferredFormat] = useState<string>(FORMAT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [consentToContact, setConsentToContact] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submissionResult, setSubmissionResult] = useState<{
    id: string;
    programmeName: string;
    fullName: string;
    emailDelivered: boolean;
  } | null>(null);

  function handleProgrammeSelect(value: string) {
    const match = programmes.find((p) => p.id === value);
    if (match) {
      setSelectedProgrammeId(match.id);
      setSelectedProgrammeName(match.title);
    } else {
      setSelectedProgrammeId("");
      setSelectedProgrammeName(value);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const clientErrors: Record<string, string[]> = {};
    if (fullName.trim().length < 2) clientErrors.fullName = ["Please enter your full name."];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) clientErrors.email = ["Enter a valid email address."];
    if (phone.trim().length < 7) clientErrors.phone = ["Enter a valid phone number."];
    if (whatsappInput.trim().length < 7) clientErrors.whatsappNumber = ["Enter a valid WhatsApp number."];
    if (!consentToContact) clientErrors.consentToContact = ["Consent is required so admissions can contact you."];

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setErrorMessage("Please complete all required fields highlighted below.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          whatsappNumber: whatsappInput.trim(),
          country: country.trim(),
          tradingExperience,
          programmeId: selectedProgrammeId || null,
          programmeName: selectedProgrammeName,
          preferredFormat,
          message: message.trim(),
          consentToContact,
          sourcePage,
          website: honeypot,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success || !json.id) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        setErrorMessage(json.error || "Unable to submit your application right now. Please try again.");
        setSubmitting(false);
        return;
      }

      setSubmissionResult({
        id: json.id,
        programmeName: selectedProgrammeName,
        fullName: fullName.trim(),
        emailDelivered: Boolean(json.emailDelivered),
      });
    } catch {
      setErrorMessage("Network error while saving your application. Please try again or reach us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submissionResult) {
    const waText = `Hello EKnowFX Admissions, I just submitted an enrollment inquiry (Ref: ${submissionResult.id}) for ${submissionResult.programmeName}. My name is ${submissionResult.fullName}.`;
    const waHref = buildWhatsAppUrl(whatsappNumber, waText);

    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Application Recorded — Ref #{submissionResult.id.slice(-8).toUpperCase()}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0F172A]">
              Thank you, {submissionResult.fullName}.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Your enrollment inquiry for <strong className="text-[#0F172A]">{submissionResult.programmeName}</strong>{" "}
              has been saved securely. An EKnowFX admissions coordinator will follow up with confirmed cohort dates and
              onboarding steps.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Continue on WhatsApp
              </a>
              <Link
                href="/academy"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#3A4392]"
              >
                Explore Programmes
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enroll-website">Leave blank</label>
        <input
          id="enroll-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {errorMessage && (
        <div role="alert" className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enroll-name" className="block text-xs font-semibold text-slate-700">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enroll-name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g., Adewale Ogunleye"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="ek-input mt-1.5"
          />
          {fieldErrors.fullName && <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName[0]}</p>}
        </div>

        <div>
          <label htmlFor="enroll-email" className="block text-xs font-semibold text-slate-700">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="enroll-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="ek-input mt-1.5"
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email[0]}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enroll-phone" className="block text-xs font-semibold text-slate-700">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="enroll-phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+234 800 000 0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="ek-input mt-1.5"
          />
          {fieldErrors.phone && <p className="mt-1 text-xs text-red-600">{fieldErrors.phone[0]}</p>}
        </div>

        <div>
          <label htmlFor="enroll-whatsapp" className="block text-xs font-semibold text-slate-700">
            WhatsApp Number <span className="text-red-600">*</span>
          </label>
          <input
            id="enroll-whatsapp"
            type="tel"
            required
            placeholder="+234 800 000 0000"
            value={whatsappInput}
            onChange={(e) => setWhatsappInput(e.target.value)}
            className="ek-input mt-1.5"
          />
          {fieldErrors.whatsappNumber && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.whatsappNumber[0]}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enroll-country" className="block text-xs font-semibold text-slate-700">
            Country <span className="text-red-600">*</span>
          </label>
          <input
            id="enroll-country"
            type="text"
            required
            autoComplete="country-name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="ek-input mt-1.5"
          />
        </div>

        <div>
          <label htmlFor="enroll-experience" className="block text-xs font-semibold text-slate-700">
            Trading Experience <span className="text-red-600">*</span>
          </label>
          <select
            id="enroll-experience"
            value={tradingExperience}
            onChange={(e) => setTradingExperience(e.target.value)}
            className="ek-input mt-1.5"
          >
            {EXPERIENCE_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enroll-programme" className="block text-xs font-semibold text-slate-700">
            Programme of Interest <span className="text-red-600">*</span>
          </label>
          <select
            id="enroll-programme"
            value={selectedProgrammeId || selectedProgrammeName}
            onChange={(e) => handleProgrammeSelect(e.target.value)}
            className="ek-input mt-1.5"
          >
            {programmes.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title} ({p.experienceLevel})
              </option>
            ))}
            <option value="General Mentorship Consultation">General Mentorship Consultation</option>
          </select>
        </div>

        <div>
          <label htmlFor="enroll-format" className="block text-xs font-semibold text-slate-700">
            Preferred Training Format <span className="text-red-600">*</span>
          </label>
          <select
            id="enroll-format"
            value={preferredFormat}
            onChange={(e) => setPreferredFormat(e.target.value)}
            className="ek-input mt-1.5"
          >
            {FORMAT_OPTIONS.map((fmt) => (
              <option key={fmt} value={fmt}>
                {fmt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enroll-message" className="block text-xs font-semibold text-slate-700">
          Additional Message / Goals (Optional)
        </label>
        <textarea
          id="enroll-message"
          rows={4}
          placeholder="Tell us about your schedule preferences or questions..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="ek-input mt-1.5"
        />
      </div>

      <div className="rounded-lg border border-slate-200 bg-[#F8FAFF] p-4">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={consentToContact}
            onChange={(e) => setConsentToContact(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#3A4392]"
          />
          <span>
            I consent to EKnowFX contacting me via email, phone, or WhatsApp regarding my training inquiry, and I
            acknowledge that forex trading carries significant risk and EKnowFX provides educational services without
            guaranteed returns. View our{" "}
            <Link href="/privacy-policy" className="font-medium text-[#3A4392] underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.consentToContact && (
          <p className="mt-2 text-xs text-red-600">{fieldErrors.consentToContact[0]}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#3A4392] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2B3375] disabled:opacity-60 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Application...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Enrollment Inquiry
          </>
        )}
      </button>
    </form>
  );
}
