// controllers/formController.js
import { sendEmail } from "../utils/sendEmail.js";
import { saveToGoogleSheets } from "../utils/googleSheets.js";

const REQUIRED = ["email", "first", "last", "company_name", "software_type"];

function formatDate() {
  return new Date().toLocaleString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short",
  });
}

export async function handleFormSubmit(req, res) {
  try {
    const body = req.body || {};
    for (const key of REQUIRED) {
      if (!String(body[key] ?? "").trim()) {
        return res.status(400).json({
          success: false,
          field: key,
          message: `Field "${key}" is required.`,
        });
      }
    }

    const formData = {
      email: String(body.email).trim(),
      first: String(body.first).trim(),
      last: String(body.last).trim(),
      company_name: String(body.company_name || "").trim(),
      software_type: String(body.software_type || "").trim(),
      message: String(body.message || "").trim(),
      subscribe: Boolean(body.subscribe),
      submittedAt: formatDate(),
      ip: req.headers["x-forwarded-for"] || req.socket.remoteAddress || "",
      ua: req.headers["user-agent"] || "",
    };

    // You can switch these two lines if you prefer email first
    await saveToGoogleSheets(formData);
    await sendEmail(formData);

    return res.json({ success: true, message: "Form submitted successfully!" });
  } catch (err) {
    // Expose a concise hint to help you pinpoint which step failed (email/sheets/config)
    const safeMsg =
      String(err?.message || "")
        .slice(0, 160) || "Unknown error";

    console.error("Form error:", safeMsg);
    return res.status(500).json({
      success: false,
      message: safeMsg.startsWith("SHEETS_") ||
               safeMsg.startsWith("EMAIL_") ||
               safeMsg.startsWith("SHEETS_CONFIG") ||
               safeMsg.startsWith("EMAIL_CONFIG")
        ? safeMsg
        : "Something went wrong while processing your request.",
    });
  }
}
