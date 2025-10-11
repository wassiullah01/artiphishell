Repo Layout
.
├── web/                     # Frontend (React + Vite)
│   ├── src/                 # Components, pages, styles, assets
│   ├── public/              # Public assets (favicon, etc.)
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
└── server/                  # Backend (Express)
    ├── controllers/
    │   └── formController.js
    ├── routes/
    │   └── formRoutes.js
    ├── utils/
    │   ├── sendEmail.js
    │   └── googleSheets.js
    ├── index.js
    ├── package.json
    ├── .env.example
    └── vercel.json         # If deploying to Vercel

Prereqs

Node.js 18+

A Google account (for Google Cloud & Google Sheets)

A Gmail inbox (to send or relay email; App Password required)

Git

Frontend (web/)
1) Local development
cd web
cp .env.example .env        # then edit values
npm ci
npm run dev                 # http://localhost:5173


Key env var used by the frontend:

VITE_API_BASE — your backend base URL

Local dev: http://localhost:5000 (or whatever your server runs on)

Production (e.g., Vercel): https://api.yourdomain.com or https://<your-app>.vercel.app

The frontend never stores secrets. This is just the backend URL.

2) Build for production
cd web
npm run build               # output in web/dist

3) Static hosting options

GitHub Pages (already supported):

Pages deploys from web/ with an Actions workflow, or you can host web/dist/ on any CDN

Any static host (S3 + CloudFront, Netlify, Vercel static, etc.)

If using GitHub Pages under a user/org domain (https://username.github.io/repo/), Vite’s base must match the repo name. We’ve already accounted for this during earlier work.

Backend (server/)
1) What it does

POST /api/form — receives a pricing form submission

Validates fields

Sends an email to your inbox (Nodemailer)

Appends the submission as a row to Google Sheets

2) Local development
cd server
cp .env.example .env        # edit values (see Env Vars section)
npm ci
npm run dev                 # or: node index.js
# server runs on http://localhost:5000


Connect the frontend to local backend: set web/.env → VITE_API_BASE=http://localhost:5000 then run frontend npm run dev.

3) Deploy (Vercel — recommended)

You can deploy the server/ folder directly as a Vercel project.

In Vercel, create a new Project:

Root Directory: server/

Framework Preset: Other

Add Environment Variables (see section below)

Ensure vercel.json exists in server/:

{
  "version": 2,
  "builds": [{ "src": "index.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "index.js" }]
}


Render works similarly: create a Web Service → root = server/ → Start command node index.js → add env vars.

4) Backend endpoints

GET /api/health → { ok: true, service: "artiphishell-backend" }

POST /api/form → { success: true, message: "Form submitted successfully!" }
Body shape (JSON):

{
  "email": "you@company.com",
  "first": "Ada",
  "last": "Lovelace",
  "company_name": "ACME",
  "software_type": "C/C++ microservices",
  "message": "Optional long text",
  "subscribe": true
}

Environment Variables

Where to set these?

Local dev: server/.env (never commit; keep .env.example)

Vercel/Render: Project → Settings → Environment Variables

Frontend: web/.env for VITE_API_BASE only

server/.env.example
# Server
PORT=5000

# CORS / Frontend origin (NO trailing path)
# If your site is https://www.artiphishell.com, use that.
FRONTEND_ORIGIN=https://wassiullah01.github.io

# Optional: allow multiple origins (comma-separated)
# EXTRA_ALLOWED_ORIGINS=https://artiphishell.vercel.app,https://www.artiphishell.com

# Email (Nodemailer)
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_gmail_app_password
RECEIVER_EMAIL=destination_inbox@company.com

# Optional explicit SMTP (if not using Gmail shortcut)
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=465

# Google Sheets
GOOGLE_SHEET_ID=your_google_sheet_id

# Service account credentials:
# Prefer this in cloud env: base64 or raw JSON (see sections below).
# GOOGLE_SERVICE_ACCOUNT_BASE64=...   # (base64 of JSON or the raw minified JSON itself)
# or
# GOOGLE_SERVICE_ACCOUNT_JSON=...     # (raw minified JSON)
# Local fallback:
# GOOGLE_APPLICATION_CREDENTIALS=./service-account.json

Google Cloud — Service Account & Sheets

We use a Service Account to write to Google Sheets programmatically.

1) Create a Google Cloud project

Visit https://console.cloud.google.com/

Create a project (e.g., artiphishell-prod)

2) Enable the Google Sheets API

APIs & Services → Enable APIs and Services → search “Google Sheets API” → Enable

3) Create a Service Account + Key

IAM & Admin → Service Accounts → Create

Roles: you don’t need special roles in IAM for Sheets; the scope is granted at OAuth level

After creation → Keys → Add Key → Create new key → JSON

Download the JSON (this is your service-account.json)

The JSON has this shape:

{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "your-private-key-id",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "service-account@project.iam.gserviceaccount.com",
  "client_id": "your-client-id",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "..."
}

4) Share the Google Sheet with the service account

Create a new Google Sheet (name: Artiphishell Pricing Requests)

Copy the Sheet ID from its URL, e.g.
https://docs.google.com/spreadsheets/d/<THIS_IS_SHEET_ID>/edit#gid=0

Click Share and invite the service account email (from the JSON) with Editor access

In .env: GOOGLE_SHEET_ID=<the_id_you_copied>

5) How to provide the credentials to the backend

You have three options (use one):

A) Preferred on Vercel/Render — GOOGLE_SERVICE_ACCOUNT_BASE64

This var can hold:

either the base64 of your JSON

or the raw JSON minified on one line (the code accepts both)

Minify the JSON to one line:

macOS/Linux:

cat service-account.json | python -c 'import sys,json; print(json.dumps(json.load(sys.stdin)))'


(Or use jq -c . service-account.json if you have jq)

Windows (PowerShell):

Get-Content service-account.json -Raw | ConvertFrom-Json | ConvertTo-Json -Compress


Convert to base64 (optional, if you prefer true base64):

macOS/Linux:

base64 -i service-account.json | tr -d '\n'


Windows (PowerShell):

[Convert]::ToBase64String([IO.File]::ReadAllBytes("service-account.json"))


Paste the resulting single line into Vercel/Render under GOOGLE_SERVICE_ACCOUNT_BASE64.

B) Alternative env — GOOGLE_SERVICE_ACCOUNT_JSON

Put the minified one-line JSON directly into this env var.

C) Local dev fallback — file on disk

Save the JSON as server/service-account.json

Ensure .env has GOOGLE_APPLICATION_CREDENTIALS=./service-account.json

Never commit this file.

Gmail — App Password

Why: Google blocks standard username/password SMTP from many servers. App Passwords solve this.

Your EMAIL_USER must be a Gmail address using 2-Step Verification.

https://myaccount.google.com/security
 → Turn on 2-Step Verification

Create an App Password:

https://myaccount.google.com/apppasswords
 → Select “Mail” + “Other” → Generate

In server/.env (or Vercel/Render env):

EMAIL_USER=your_address@gmail.com

EMAIL_PASS=<the_16_char_app_password>

RECEIVER_EMAIL=<where to receive submissions>

That’s it — our Nodemailer config supports Gmail out of the box.
If you prefer your own SMTP, set SMTP_HOST and SMTP_PORT as well.

CORS & Origins

Important: CORS compares origin (scheme + host + port), not paths.

If frontend is on GitHub Pages at
https://wassiullah01.github.io/artiphishell/
the origin is https://wassiullah01.github.io.

Set in backend env:

FRONTEND_ORIGIN=https://wassiullah01.github.io
# Optionally allow additional origins:
EXTRA_ALLOWED_ORIGINS=https://artiphishell.vercel.app,https://www.artiphishell.com


The server normalizes and safely handles preflight (OPTIONS 204) so you won’t see the dreaded “Network error / 500 on OPTIONS”.

Frontend → Backend wiring

In the frontend, we post to the backend using axios:

// web/src/pages/Pricing.jsx (excerpt)
const API_BASE =
  import.meta.env.VITE_API_BASE?.replace(/\/+$/, "") ||
  "https://your-backend.vercel.app";

await axios.post(`${API_BASE}/api/form`, values, {
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});


Make sure you rebuild the frontend after changing VITE_API_BASE.

What NOT to commit

web/node_modules/, server/node_modules/

web/dist/ (build output)

Any .env files (keep .env.example)

server/service-account.json (if you use the local fallback for dev)

OS/editor junk (.DS_Store, Thumbs.db)

A monorepo .gitignore (root) like this is fine:

.DS_Store
Thumbs.db
*.log

web/node_modules/
web/dist/
web/.env
web/.env.*

server/node_modules/
server/.env
server/service-account.json
server/.vercel/
server/.render/

**/.cache/

Production Checklist

Frontend

VITE_API_BASE points to the public backend URL

Built and deployed (Pages / CDN / static host)

Backend

Deployed on Vercel/Render with the env vars below

If using a custom domain, add it in provider dashboard and set DNS

Env Vars set in backend

FRONTEND_ORIGIN = https://<your-frontend-origin> (no path)

EXTRA_ALLOWED_ORIGINS = (optional) comma-separated list

EMAIL_USER, EMAIL_PASS, RECEIVER_EMAIL

GOOGLE_SHEET_ID

GOOGLE_SERVICE_ACCOUNT_BASE64 or GOOGLE_SERVICE_ACCOUNT_JSON

Google Sheet shared with the service account email

Test live:

GET /api/health

Submit form from the live frontend

Check inbox + Google Sheet row

Troubleshooting

OPTIONS 500 / “Network Error”
99% CORS. Ensure FRONTEND_ORIGIN contains only the origin
(e.g., https://wassiullah01.github.io, not /artiphishell/).

500 with message “SHEETS_*”

Service account not found or malformed (check base64/JSON)

Sheet ID wrong or the sheet isn’t shared with the service account

500 with message “EMAIL_*”

App Password missing/invalid

Gmail blocked the attempt (ensure 2-Step Verification & App Password)

If using custom SMTP, confirm SMTP_HOST/SMTP_PORT/credentials

Frontend still calling old URL

Rebuild + redeploy after changing VITE_API_BASE

Security Notes

Never commit secrets (.env, service-account JSON).

Prefer GOOGLE_SERVICE_ACCOUNT_BASE64 (or JSON) as cloud env var, not a file.

Keep RECEIVER_EMAIL a distro list if multiple stakeholders need the messages.

Contact Points in Code

Form handler: server/controllers/formController.js

Email sender: server/utils/sendEmail.js

Google Sheets: server/utils/googleSheets.js

CORS & server entry: server/index.js

Pricing form (frontend): web/src/pages/Pricing.jsx