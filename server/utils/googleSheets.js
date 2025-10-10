// utils/googleSheets.js
import { google } from "googleapis";
import fs from "node:fs";

const SHEET_ID = process.env.GOOGLE_SHEET_ID;
const DEFAULT_RANGE = "Sheet1!A:H";

// Load service-account credentials from a file or env var
function getCredentials() {
  // 1) Prefer a JSON blob in env variable (useful on Vercel/Render)
  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    return JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
  }

  // 2) Fall back to file (local dev or if you commit the file to deploy target)
  const filePath =
    process.env.GOOGLE_APPLICATION_CREDENTIALS || "./service-account.json";
  if (!fs.existsSync(filePath)) {
    throw new Error(
      `Google credentials not found. Set GOOGLE_SERVICE_ACCOUNT_JSON or provide ${filePath}`
    );
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

let sheetsClient;

/** initialize sheets client once */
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

async function ensureSheetExists(sheets, spreadsheetId, title = "Sheet1") {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const exists = meta.data.sheets?.some(
    (s) => s.properties?.title === title
  );
  if (exists) return;

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        {
          addSheet: {
            properties: { title },
          },
        },
      ],
    },
  });
}

export async function saveToGoogleSheets(data) {
  if (!SHEET_ID) {
    throw new Error("GOOGLE_SHEET_ID env var is required");
  }
  const sheets = getSheets();

  // make sure 'Sheet1' exists
  await ensureSheetExists(sheets, SHEET_ID, "Sheet1");

  const row = [
    data.submittedAt || "",
    data.email || "",
    data.first || "",
    data.last || "",
    data.company_name || "",
    data.software_type || "",
    data.message || "",
    data.subscribe ? "Yes" : "No",
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: DEFAULT_RANGE,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [row] },
  });
}
