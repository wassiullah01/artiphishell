// index.js — fixed for Vercel/Render and proper CORS handling

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import formRoutes from "./routes/formRoutes.js";

dotenv.config();

const app = express();
app.use(express.json({ limit: "1mb" }));

// ---- ALLOWED ORIGINS ----
// Path segments (/artiphishell/) are ignored in CORS, so we strip them.
const ALLOWED_ORIGINS = new Set([
  (process.env.FRONTEND_ORIGIN || "https://wassiullah01.github.io").replace(/\/+$/, ""),
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]);

// ---- CORS middleware ----
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true); // allow server-to-server & tools
      try {
        const cleanOrigin = origin.replace(/\/+$/, "");
        if (ALLOWED_ORIGINS.has(cleanOrigin)) return callback(null, true);
        console.warn("❌ CORS blocked:", origin);
        return callback(new Error("CORS: origin not allowed"), false);
      } catch (err) {
        return callback(err);
      }
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
  })
);

// Always respond to preflight to avoid 500s
app.options("*", cors());

// ---- Health check ----
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "artiphishell-backend" });
});

// ---- Routes ----
app.use("/api/form", formRoutes);

// ---- Local server (for dev) ----
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== "production" && !process.env.VERCEL) {
  app.listen(PORT, () => console.log(`✅ API running at http://localhost:${PORT}`));
}

// Export for Vercel / Render
export default app;