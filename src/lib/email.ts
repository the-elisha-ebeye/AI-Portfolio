import "server-only";
import { Resend } from "resend";
import type { ContactData } from "@/lib/contact-schema";

export type DeliveryResult =
  | { status: "sent" }
  | { status: "not-configured" }
  | { status: "failed"; reason: string };

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildEnquiryEmail(data: ContactData) {
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Company", data.company || "Not provided"],
    ["Service", data.service],
    ["Budget", data.budget || "Not provided"],
    ["Heard about me via", data.referral || "Not provided"],
  ];

  const text = [
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Project or challenge:",
    data.message,
  ].join("\n");

  const html = `<div style="font-family:system-ui,sans-serif;line-height:1.5;color:#111">
<h2 style="margin:0 0 16px">New project enquiry</h2>
<table style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#555">${escapeHtml(k)}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
<h3 style="margin:24px 0 8px">Project or challenge</h3>
<p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message)}</p>
</div>`;

  // Header injection is impossible here (the SDK sends JSON), but keep the subject single-line.
  const subject = `New enquiry: ${data.service} from ${data.name}`
    .replace(/[\r\n]+/g, " ")
    .slice(0, 150);

  return { subject, text, html };
}

export async function deliverEnquiry(
  data: ContactData,
): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) return { status: "not-configured" };

  const resend = new Resend(apiKey);
  const { subject, text, html } = buildEnquiryEmail(data);

  try {
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject,
      text,
      html,
    });
    if (error) return { status: "failed", reason: error.message };
    return { status: "sent" };
  } catch (err) {
    return {
      status: "failed",
      reason: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
