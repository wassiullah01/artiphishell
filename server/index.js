// index.js (ESM – works on Vercel + Render + local)
// Run locally: `npm run dev`
// Deploy: Vercel/Render will import the app (export default app)

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import formRoutes from "./routes/formRoutes.js";

dotenv.config();

const app = express();

// ---------- Security & body parsing ----------
app.use(express.json({ limit: "1mb" }));

// CORS: only allow your production frontend + localhost in dev
const ALLOWED_ORIGINS = [
  process.env.FRONTEND_ORIGIN || "https://wassiullah01.github.io",
  "http://localhost:5173", // Vite dev
  "http://127.0.0.1:5173",
];

app.use(
  cors({
    origin(origin, cb) {
      // Allow non-browser clients / curl (no origin)
      if (!origin) return cb(null, true);
      if (ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
      return cb(new Error("CORS: origin not allowed"), false);
    },
    methods: ["POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "artiphishell-backend" });
});

// Routes
app.use("/api/form", formRoutes);

// ------------- Start server locally -------------
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== "production" && !process.env.VERCEL) {
  app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
}

// Export for Vercel/Render
export default app;