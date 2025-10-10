// utils/sendEmail.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;
const RECEIVER_EMAIL = process.env.RECEIVER_EMAIL;

if (!EMAIL_USER || !EMAIL_PASS || !RECEIVER_EMAIL) {
  console.warn(
    "[sendEmail] Missing EMAIL_USER / EMAIL_PASS / RECEIVER_EMAIL in environment."
  );
}

function htmlEscape(str = "") {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export default async function sendEmail(data) {
  // Gmail SMTP (App Password required) or your SMTP
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });

  const subject = `New pricing request from ${data.first} ${data.last}`;
  const html = `
    <div style="font-family:Inter,system-ui,Segoe UI,Arial,sans-serif;padding:16px;">
      <h2 style="margin:0 0 8px;">New Pricing Request</h2>
      <p style="margin:0 0 16px;color:#667085;">Submitted at <b>${htmlEscape(
        data.submittedAt
      )}</b></p>
      <table style="border-collapse:collapse;width:100%;max-width:640px;">
        ${[
          ["Email", data.email],
          ["First name", data.first],
          ["Last name", data.last],
          ["Company", data.company_name || "—"],
          ["Software type", data.software_type || "—"],
          ["Subscribe", data.subscribe ? "Yes" : "No"],
          ["Message", data.message || "—"],
          ["IP", data.ip || "—"],
          ["User Agent", data.ua || "—"],
        ]
          .map(
            ([k, v]) => `
          <tr>
            <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#0b1220;color:#cbd5e1;">${htmlEscape(
              k
            )}</td>
            <td style="padding:10px 12px;border:1px solid #e5e7eb;background:#0b1220;color:#f1f5f9;">${htmlEscape(
              String(v)
            )}</td>
          </tr>`
          )
          .join("")}
      </table>
    </div>
  `;

  await transporter.sendMail({
    from: `"Artiphishell Forms" <${EMAIL_USER}>`,
    to: RECEIVER_EMAIL,
    subject,
    html,
  });
}
