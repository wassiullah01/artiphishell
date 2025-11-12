import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import formRoutes from "./routes/formRoutes.js";

dotenv.config();

const app = express();
app.use(express.json({ limit: "1mb" }));

// ---- ALLOWED ORIGINS ----
// Normalize FRONTEND_ORIGIN env and accept both the root GH Pages and the project path
const envOrigin = (process.env.FRONTEND_ORIGIN || "https://wassiullah01.github.io/artiphishell")
  .replace(/\/+$/, "");

const ALLOWED_ORIGINS = new Set([
  envOrigin,
  "https://wassiullah01.github.io",
  "https://wassiullah01.github.io/artiphishell",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]);

// ---- CORS middleware ----
const corsOptions = {
  origin(origin, callback) {
    // allow non-browser requests (Postman, server-to-server) when origin is undefined
    if (!origin) return callback(null, true);

    const cleanOrigin = origin.replace(/\/+$/, "");
    const allowed = ALLOWED_ORIGINS.has(cleanOrigin);

    // IMPORTANT: do NOT pass an Error to callback for disallowed origins,
    // because that will cause a 500. Instead, pass (null, false).
    // Browser will block the request client-side if not allowed.
    return callback(null, allowed);
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  optionsSuccessStatus: 204, // for legacy browsers; preflight success status
  credentials: false,
};

app.use(cors(corsOptions));
// Ensure all OPTIONS preflight requests are handled by CORS middleware
app.options("*", cors(corsOptions));

// ---- Health check ----
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "artiphishell-backend" });
});

// ---- Routes ----
app.use("/api/form", formRoutes);

// ---- Global error handler (safe) ----
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err && (err.stack || err));
  if (res.headersSent) return next(err);
  res.status(500).json({ error: "Internal server error" });
});

// ---- Local server (for dev) ----
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== "production" && !process.env.VERCEL) {
  app.listen(PORT, () => console.log(`✅ API running at http://localhost:${PORT}`));
}

// Export for Vercel / Render
export default app;