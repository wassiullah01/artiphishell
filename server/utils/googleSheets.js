// utils/googleSheets.js
import { google } from "googleapis";
import fs from "node:fs";

const SHEET_ID = process.env.GOOGLE_SHEET_ID;
const DEFAULT_RANGE = "Sheet1!A1:H";

/**
 * Read service account creds from one of:
 * 1) GOOGLE_SERVICE_ACCOUNT_BASE64  (JSON or base64 of JSON)
 * 2) GOOGLE_SERVICE_ACCOUNT_JSON    (plain JSON string)
 * 3) GOOGLE_APPLICATION_CREDENTIALS file path fallback (local dev)
 */
function getCredentials() {
  const fromBase64 = process.env.GOOGLE_SERVICE_ACCOUNT_BASE64;
  if (fromBase64) {
    // Accept either raw JSON or base64-encoded JSON in the same var
    const maybeJson = fromBase64.trim();
    if (maybeJson.startsWith("{")) {
      return JSON.parse(maybeJson);
    }
    const decoded = Buffer.from(maybeJson, "base64").toString("utf8");
    return JSON.parse(decoded);
  }

  const fromJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (fromJson) {
    return JSON.parse(fromJson);
  }

  // Local dev fallback
  const filePath = process.env.GOOGLE_APPLICATION_CREDENTIALS || "./service-account.json";
  if (!fs.existsSync(filePath)) {
    throw new Error(
      "Google credentials not found. Provide GOOGLE_SERVICE_ACCOUNT_BASE64 (recommended) " +
      "or GOOGLE_SERVICE_ACCOUNT_JSON, or a local service-account.json file."
    );
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

let sheetsClient;

function getSheets() {
  if (sheetsClient) return sheetsClient;

  const credentials = getCredentials();
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  sheetsClient = google.sheets({ version: "v4", auth });
  return sheetsClient;
}

/** Ensure that the sheet 'Sheet1' exists */
async function ensureSheetExists(sheets, spreadsheetId, title = "Sheet1") {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const exists = meta.data.sheets?.some((s) => s.properties?.title === title);
  if (exists) return;

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [{ addSheet: { properties: { title } } }],
    },
  });
}

/** Ensure that the first row has column headers */
async function ensureHeaderRow(sheets, spreadsheetId) {
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: "Sheet1!A1:H1",
  });

  if (res.data.values && res.data.values.length > 0) return; // already has headers

  const headers = [
    "Submitted At",
    "Email",
    "First Name",
    "Last Name",
    "Company Name",
    "Software Type",
    "Message",
    "Subscribed",
  ];

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: "Sheet1!A1:H1",
    valueInputOption: "RAW",
    requestBody: { values: [headers] },
  });
}

/** Save a new submission row into Google Sheets */
export async function saveToGoogleSheets(data) {
  if (!SHEET_ID) throw new Error("SHEETS_CONFIG: GOOGLE_SHEET_ID env var is required");

  const sheets = getSheets();
  await ensureSheetExists(sheets, SHEET_ID, "Sheet1");
  await ensureHeaderRow(sheets, SHEET_ID);

  const row = [
    data.submittedAt || new Date().toLocaleString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZoneName: "short",
    }),
    data.email || "",
    data.first || "",
    data.last || "",
    data.company_name || "",
    data.software_type || "",
    data.message || "",
    data.subscribe ? "Yes" : "No",
  ];

  try {
    await sheets.spreadsheets.values.append({
      spreadsheetId: SHEET_ID,
      range: DEFAULT_RANGE,
      valueInputOption: "USER_ENTERED",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values: [row] },
    });
  } catch (err) {
    throw new Error(`SHEETS_APPEND_FAILED: ${err?.message || err}`);
  }
}
