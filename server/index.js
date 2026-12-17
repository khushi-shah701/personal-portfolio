import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import "dotenv/config";
import cors from "cors";
import express from "express";
import multer from "multer";
import contactRouter from "./routes/contact.js";
import projectsRouter from "./routes/projects.js";
import storageRouter from "./routes/storage.js";
import { STORAGE_BUCKET, isSupabaseConfigured } from "./supabase.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    supabaseConfigured: isSupabaseConfigured(),
    bucket: STORAGE_BUCKET,
  });
});

app.use("/api/projects", projectsRouter);
app.use("/api/contact", contactRouter);
app.use("/api/storage", storageRouter);

if (process.env.NODE_ENV === "production" && fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });
}

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: err.message });
  }

  if (err?.message?.startsWith("Unsupported file type")) {
    return res.status(400).json({ error: err.message });
  }

  console.error(err);
  return res.status(err?.status || 500).json({
    error: err?.message || "Internal server error",
  });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
  if (!isSupabaseConfigured()) {
    console.warn(
      "Supabase is not configured yet. Copy .env.example to .env and add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
    );
  }
});
