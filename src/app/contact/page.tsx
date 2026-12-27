import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { getPublishedBranches, getSiteSettings } from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact EKnowFX",
  description:
    "Connect with EKnowFX admissions via web inquiry, WhatsApp, email, or our official Telegram community.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [settings, branches] = await Promise.all([getSiteSettings(), getPublishedBranches()]);
  const whatsappHref = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappDefaultMessage);

  return (
    <>
      <PageHeader
        eyebrow="Admissions & Support"
        title="Contact EKnowFX"
        description="Have questions about our forex training programmes, upcoming cohorts, or personalised mentorship? Reach our team directly."
        breadcrumb={[{ label: "Contact" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Direct Channels */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
                <h2 className="font-display text-xl font-bold text-[#0F172A]">Direct Communication Channels</h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#3A4392]" />
                    <div>
                      <p className="text-xs text-slate-500">Phone / WhatsApp Admissions</p>
                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-medium text-[#0F172A] hover:text-[#3A4392]">
                        {settings.primaryPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#3A4392]" />
                    <div>
                      <p className="text-xs text-slate-500">Email</p>
                      <a href={`mailto:${settings.contactEmail}`} className="font-medium text-[#0F172A] hover:text-[#3A4392]">
                        {settings.contactEmail}
                      </a>
                    </div>
                  </div>

                  {settings.telegramUrl && (
                    <div className="flex items-start gap-3">
                      <Send className="mt-0.5 h-4 w-4 shrink-0 text-[#3A4392]" />
                      <div>
                        <p className="text-xs text-slate-500">Official Telegram Community</p>
                        <a
                          href={settings.telegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#0F172A] hover:text-[#3A4392]"
                        >
                          {settings.telegramUrl.replace(/^https?:\/\//, "")}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 hover:border-emerald-500 hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Start a WhatsApp Conversation
                </a>
              </div>

              {/* Training Centres */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#3A4392]" />
                  <h2 className="font-display text-lg font-bold text-[#0F172A]">Training Centres &amp; Online Reach</h2>
                </div>

                {branches.length > 0 ? (
                  <div className="mt-4 space-y-4">
                    {branches.map((branch) => (
                      <div key={branch.id} className="rounded-lg border border-slate-200 bg-[#F5F7FC] p-4">
                        <p className="font-display text-sm font-semibold text-[#0F172A]">{branch.name}</p>
                        <p className="mt-1 text-xs text-slate-600">{branch.address}</p>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {branch.city}, {branch.state}, {branch.country}
                        </p>
                        {branch.hours && <p className="mt-1 text-[11px] text-[#3A4392]">{branch.hours}</p>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    EKnowFX delivers live online training accessible nationwide in Nigeria and internationally.
                    In-person cohort availability and confirmed regional training venues (historically hosted in Ibadan
                    and Benin City) are shared directly by admissions upon inquiry.
                  </p>
                )}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
