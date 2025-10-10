// utils/sendEmail.js
import nodemailer from "nodemailer";

function htmlEscape(s = "") {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function sendEmail(formData) {
  const {
    EMAIL_USER,
    EMAIL_PASS,
    RECEIVER_EMAIL,
    SMTP_HOST,
    SMTP_PORT,
  } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS || !RECEIVER_EMAIL) {
    throw new Error("EMAIL_CONFIG_MISSING: EMAIL_USER/EMAIL_PASS/RECEIVER_EMAIL");
  }

  // Prefer explicit SMTP if provided; otherwise use Gmail shortcut
  const transporter = SMTP_HOST
    ? nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT || 465),
        secure: Number(SMTP_PORT || 465) === 465,
        auth: { user: EMAIL_USER, pass: EMAIL_PASS },
        pool: true,
      })
    : nodemailer.createTransport({
        service: "gmail",
        auth: { user: EMAIL_USER, pass: EMAIL_PASS },
        pool: true,
      });

  const subject = `New pricing request — ${formData.first} ${formData.last}`;
  const html = `
    <div style="font-family:Inter,system-ui,Segoe UI,Arial,sans-serif;padding:16px;">
      <h2 style="margin:0 0 10px;">New Pricing Request</h2>
      <table style="border-collapse:collapse;width:100%;max-width:640px;">
        ${[
          ["Submitted", formData.submittedAt],
          ["Email", formData.email],
          ["First name", formData.first],
          ["Last name", formData.last],
          ["Company", formData.company_name || "—"],
          ["Software type", formData.software_type || "—"],
          ["Subscribed", formData.subscribe ? "Yes" : "No"],
          ["Message", formData.message || "—"],
        ]
          .map(
            ([k, v]) => `
        <tr>
          <td style="padding:8px 10px;border:1px solid #e5e7eb;background:#0b1220;color:#aeb8d4;">${htmlEscape(
            k
          )}</td>
          <td style="padding:8px 10px;border:1px solid #e5e7eb;background:#0b1220;color:#eaf0ff;">${htmlEscape(
            String(v ?? "")
          )}</td>
        </tr>`
          )
          .join("")}
      </table>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Artiphishell Forms" <${EMAIL_USER}>`,
      to: RECEIVER_EMAIL,
      subject,
      html,
    });
  } catch (err) {
    throw new Error(`EMAIL_SEND_FAILED: ${err?.message || err}`);
  }
}
