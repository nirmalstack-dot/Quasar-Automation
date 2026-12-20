import nodemailer from "nodemailer";
import type { EnquiryFormValues } from "@/lib/validations";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendEnquiryNotificationEmail(
  data: Omit<EnquiryFormValues, "website" | "formLoadedAt">
): Promise<{ sent: boolean }> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true";

  if (!host || !user || !pass) {
    return { sent: false };
  }

  const toEmail =
    process.env.ENQUIRY_TO_EMAIL?.trim() || "quasarautomation0731@gmail.com";
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim() || user;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const subject = `New CNC/VMC Enquiry: ${data.serviceRequired} — ${data.companyName}`;

  const textBody = [
    "QUASAR AUTOMATION — New Website Enquiry",
    "==========================================",
    `Name: ${data.name}`,
    `Company: ${data.companyName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Service Required: ${data.serviceRequired}`,
    "",
    "Requirement Description:",
    data.requirementDescription,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #102C3A; max-width: 640px; margin: 0 auto; border: 1px solid #d7e2de; border-radius: 8px; overflow: hidden;">
      <div style="background: #071923; color: #ffffff; padding: 20px 24px; border-bottom: 3px solid #16865F;">
        <h2 style="margin: 0; font-size: 18px;">QUASAR AUTOMATION — New Machining Enquiry</h2>
      </div>
      <div style="padding: 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 160px;">Name</td><td>${escapeHtml(data.name)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Company</td><td>${escapeHtml(data.companyName)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Email</td><td>${escapeHtml(data.email)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Phone</td><td>${escapeHtml(data.phone)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Service Required</td><td>${escapeHtml(data.serviceRequired)}</td></tr>
        </table>
        <div style="margin-top: 16px; padding: 14px; background: #F5F8F6; border-left: 3px solid #16865F;">
          <div style="font-weight: bold; margin-bottom: 6px;">Requirement Description</div>
          <div style="white-space: pre-wrap;">${escapeHtml(data.requirementDescription)}</div>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Quasar Automation Website" <${fromEmail}>`,
    to: toEmail,
    replyTo: data.email,
    subject,
    text: textBody,
    html: htmlBody,
  });

  return { sent: true };
}
