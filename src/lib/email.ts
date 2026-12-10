import { Resend } from "resend";

const globalForResend = globalThis as unknown as { resend?: Resend };

/** Lazily create the Resend client so a missing key never breaks the build. */
export function getResend(): Resend {
  if (globalForResend.resend) return globalForResend.resend;
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    throw new Error("RESEND_API_KEY is not configured.");
  }
  const resend = new Resend(key);
  if (process.env.NODE_ENV !== "production") {
    globalForResend.resend = resend;
  }
  return resend;
}

function getFrom(): string {
  const from = process.env.EMAIL_FROM;
  if (!from) {
    throw new Error("EMAIL_FROM is not configured.");
  }
  return from;
}

export function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "http://localhost:4000"
  );
}

/**
 * The export checklist every founding user is promised: the three files the
 * reconciliation engine needs, and how to pull them.
 */
export function checklistHtml(email: string): string {
  const url = siteUrl();
  return `
    <div style="font-family:Helvetica,Arial,sans-serif;color:#1C2321;max-width:560px">
      <p style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#5C655F;margin:0 0 8px">Ledgerline</p>
      <h1 style="font-size:22px;margin:0 0 16px">Your export checklist</h1>
      <p style="font-size:15px;line-height:1.6;color:#5C655F">
        You're in as a founding user, ${email}. Your first 30-day reconciliation
        is free when we launch. Here are the three files we need, and exactly
        where to pull each one.
      </p>
      <table style="border-collapse:collapse;width:100%;margin:24px 0;font-size:15px">
        <tr>
          <td style="border-top:1px solid #E3E0D8;padding:12px 0;width:34%;color:#5C655F">Helpdesk tickets</td>
          <td style="border-top:1px solid #E3E0D8;padding:12px 0">
            Gorgias or Zendesk → Tickets → Export, CSV, including every status
            change, comment and reopened ticket.
          </td>
        </tr>
        <tr>
          <td style="border-top:1px solid #E3E0D8;padding:12px 0;color:#5C655F">Shopify refunds</td>
          <td style="border-top:1px solid #E3E0D8;padding:12px 0">
            Shopify admin → Orders → Refunds, CSV export including the order id,
            refund amount, timestamp and reason.
          </td>
        </tr>
        <tr>
          <td style="border-top:1px solid #E3E0D8;padding:12px 0;color:#5C655F">AI invoice</td>
          <td style="border-top:1px solid #E3E0D8;padding:12px 0">
            The AI vendor's invoice for the same 30-day window, showing every
            billed "resolution" and the per-resolution rate.
          </td>
        </tr>
      </table>
      <p style="font-size:14px;line-height:1.6;color:#5C655F">
        One more thing so you're never surprised later: your exports are used
        for your reconciliation only. They're never used to train models, never
        shared, and you can request deletion of every file the moment your
        report is delivered. The final report is anonymized by design.
      </p>
      <p style="margin:24px 0">
        <a href="${url}" style="background:#0E6B4A;color:#FFFFFF;text-decoration:none;padding:14px 24px;border-radius:6px;display:inline-block;font-size:15px">Back to Ledgerline</a>
      </p>
      <p style="font-size:13px;color:#5C655F">
        No spam, no sharing your email. One launch note and your checklist — that's it.
      </p>
    </div>
  `;
}

/**
 * Send the founding-user checklist. Returns false when the mail provider is
 * not configured or the send fails, so a signup is never blocked by email.
 */
export async function sendChecklist(email: string): Promise<boolean> {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return false;
  try {
    const resend = getResend();
    const { error } = await resend.emails.send({
      from: getFrom(),
      to: email,
      subject: "Your Ledgerline export checklist",
      html: checklistHtml(email),
    });
    if (error) {
      console.error("resend send failed", error.name ?? "unknown");
      return false;
    }
    return true;
  } catch {
    console.error("resend send threw");
    return false;
  }
}
