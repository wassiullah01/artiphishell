// index.js — robust CORS for GH Pages + Vercel + localhost

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import formRoutes from "./routes/formRoutes.js";

dotenv.config();

const app = express();
app.use(express.json({ limit: "1mb" }));

/** Turn any URL-ish string into a normalized origin (scheme+host+port). */
function toOrigin(str) {
  if (!str) return null;
  try {
    // If env contains a path like https://host/artiphishell/, this returns https://host
    return new URL(str).origin;
  } catch {
    // If they passed a bare origin already, keep it; otherwise null
    if (/^https?:\/\/[^/]+$/i.test(str)) return str.replace(/\/+$/, "");
    return null;
  }
}

/** Build allowed origins set from env (supports comma-separated). */
function buildAllowedOrigins() {
  const set = new Set();

  // Primary frontend (GitHub Pages origin only, NO path)
  const primary = toOrigin(process.env.FRONTEND_ORIGIN || "https://wassiullah01.github.io");
  if (primary) set.add(primary);

  // (optional) extra origins, e.g. your Vercel frontend domain
  if (process.env.EXTRA_ALLOWED_ORIGINS) {
    process.env.EXTRA_ALLOWED_ORIGINS.split(",").forEach((s) => {
      const o = toOrigin(s.trim());
      if (o) set.add(o);
    });
  }

  // Local dev (Vite)
  set.add("http://localhost:5173");
  set.add("http://127.0.0.1:5173");

  // Helpful when testing directly from your backend domain in the browser:
  if (process.env.VERCEL_URL) {
    set.add(`https://${process.env.VERCEL_URL}`);
  }
  if (process.env.BACKEND_PUBLIC_URL) {
    const o = toOrigin(process.env.BACKEND_PUBLIC_URL);
    if (o) set.add(o);
  }

  return set;
}

const ALLOWED_ORIGINS = buildAllowedOrigins();

/** Our CORS config — never throws; answers preflight with 204. */
const corsOptionsDelegate = (req, callback) => {
  const origin = req.headers.origin ? toOrigin(req.headers.origin) : null;

  const isAllowed = !origin || ALLOWED_ORIGINS.has(origin);

  const options = {
    origin: isAllowed,                     // true/false
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
    optionsSuccessStatus: 204,
    preflightContinue: false,
  };

  callback(null, options);                 // never pass an Error — avoids 500 on OPTIONS
};

// Apply CORS to every request (including preflight)
app.use(cors(corsOptionsDelegate));
// Explicitly answer all OPTIONS (preflight)
app.options("*", cors(corsOptionsDelegate));

// Health
app.get("/api/health", (_req, res) => res.json({ ok: true, service: "artiphishell-backend" }));

// Routes
app.use("/api/form", formRoutes);

// Local dev server
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== "production" && !process.env.VERCEL) {
  app.listen(PORT, () => console.log(`✅ API running at http://localhost:${PORT}`));
}

export default app;