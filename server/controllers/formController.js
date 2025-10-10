// controllers/formController.js
import sendEmail from "../utils/sendEmail.js";
import { saveToGoogleSheets } from "../utils/googleSheets.js";

const REQUIRED = ["email", "first", "last"]; // minimal required fields

export async function handleFormSubmit(req, res) {
  try {
    const {
      email = "",
      first = "",
      last = "",
      company_name = "",
      software_type = "",
      message = "",
      subscribe = false,
    } = req.body || {};

    // Basic validation
    for (const key of REQUIRED) {
      if (!req.body?.[key] || String(req.body[key]).trim() === "") {
        return res.status(400).json({
          success: false,
          field: key,
          message: `Field "${key}" is required.`,
        });
      }
    }

    const formData = {
      email: String(email).trim(),
      first: String(first).trim(),
      last: String(last).trim(),
      company_name: String(company_name || "").trim(),
      software_type: String(software_type || "").trim(),
      message: String(message || "").trim(),
      subscribe: Boolean(subscribe),
      submittedAt: new Date().toISOString(),
      ip: req.headers["x-forwarded-for"] || req.socket.remoteAddress || "",
      ua: req.headers["user-agent"] || "",
    };

    // 1) Save to Google Sheets
    await saveToGoogleSheets(formData);

    // 2) Send notification email
    await sendEmail(formData);

    return res.json({
      success: true,
      message: "Form submitted successfully!",
    });
  } catch (err) {
    console.error("Form submission error:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while processing your request.",
    });
  }
}
