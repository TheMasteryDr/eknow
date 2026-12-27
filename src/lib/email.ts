export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export interface EmailResult {
  delivered: boolean;
  provider: string;
  note?: string;
}

/**
 * Sends a transactional email via Resend when RESEND_API_KEY is configured.
 * Gracefully falls back to structured server logging in development so lead
 * capture never fails when an external email service is not yet connected.
 */
export async function sendTransactionalEmail(payload: EmailPayload): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "EKnowFX Admissions <admissions@eknowfx.com>";

  if (!apiKey) {
    console.info("[EKnowFX Email - Dev Fallback]", {
      to: payload.to,
      subject: payload.subject,
    });
    return {
      delivered: false,
      provider: "unconfigured",
      note: "RESEND_API_KEY is not configured; notification logged on server.",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [payload.to],
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error("[EKnowFX Email Error]", res.status, body);
      return { delivered: false, provider: "resend", note: `HTTP ${res.status}` };
    }

    return { delivered: true, provider: "resend" };
  } catch (err) {
    console.error("[EKnowFX Email Exception]", err);
    return { delivered: false, provider: "resend", note: "Network error" };
  }
}

export async function notifyNewEnrollment(data: {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  programmeName: string;
  preferredFormat: string;
  country: string;
}) {
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
  const results: EmailResult[] = [];

  if (adminEmail) {
    results.push(
      await sendTransactionalEmail({
        to: adminEmail,
        subject: `[EKnowFX Lead] New Enrollment Inquiry — ${data.programmeName}`,
        text: `New enrollment inquiry received.\n\nReference: ${data.id}\nName: ${data.fullName}\nEmail: ${data.email}\nPhone: ${data.phone}\nWhatsApp: ${data.whatsappNumber}\nCountry: ${data.country}\nProgramme: ${data.programmeName}\nFormat: ${data.preferredFormat}`,
        html: `<h2>New EKnowFX Enrollment Inquiry</h2><p><strong>Reference:</strong> ${data.id}</p><p><strong>Name:</strong> ${data.fullName}</p><p><strong>Email:</strong> ${data.email}</p><p><strong>Phone / WhatsApp:</strong> ${data.phone} / ${data.whatsappNumber}</p><p><strong>Country:</strong> ${data.country}</p><p><strong>Programme:</strong> ${data.programmeName}</p><p><strong>Preferred Format:</strong> ${data.preferredFormat}</p>`,
      })
    );
  }

  results.push(
    await sendTransactionalEmail({
      to: data.email,
      subject: `We received your EKnowFX inquiry (${data.programmeName})`,
      text: `Hello ${data.fullName},\n\nThank you for contacting EKnowFX regarding ${data.programmeName} (${data.preferredFormat}).\n\nOur admissions team has recorded your inquiry under reference ${data.id} and will reach out with verified programme schedules, curriculum details, and next steps.\n\nImportant: Forex and leveraged financial instruments involve significant risk. Trading education provided by EKnowFX does not guarantee profits or trading outcomes.\n\n— EKnowFX Admissions`,
      html: `<p>Hello ${data.fullName},</p><p>Thank you for contacting <strong>EKnowFX</strong> regarding <strong>${data.programmeName}</strong> (${data.preferredFormat}).</p><p>Your inquiry has been logged under reference <code>${data.id}</code>. An admissions coordinator will contact you via email or WhatsApp with confirmed schedules and enrollment options.</p><p style="font-size:12px;color:#666;">Risk Notice: Forex and leveraged financial instruments involve significant risk and may not be suitable for everyone. EKnowFX education does not guarantee profits or trading outcomes.</p>`,
    })
  );

  return results;
}
