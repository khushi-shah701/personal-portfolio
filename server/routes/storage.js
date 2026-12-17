import path from "node:path";
import { Router } from "express";
import multer from "multer";
import { requireAdmin } from "../middleware/adminAuth.js";
import { STORAGE_BUCKET, requireSupabase, supabase } from "../supabase.js";

const router = Router();

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB max
  },
  fileFilter(_req, file, cb) {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(
        new Error(
          "Unsupported file type. Allowed types: JPG, PNG, WebP, and PDF."
        )
      );
      return;
    }
    cb(null, true);
  },
});

function sanitizeFolder(rawFolder) {
  const cleaned = String(rawFolder || "general")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "");
  return cleaned || "general";
}

function sanitizeFilename(originalName) {
  const ext = path.extname(originalName).toLowerCase();
  const base = path
    .basename(originalName, ext)
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${Date.now()}-${base || "file"}${ext}`;
}

// GET /api/storage?folder=projects (list files and their public URLs)
router.get("/", requireSupabase, async (req, res, next) => {
  try {
    const folder = sanitizeFolder(req.query.folder);

    const { data, error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .list(folder, {
        limit: 100,
        sortBy: { column: "created_at", order: "desc" },
      });

    if (error) throw error;

    const files = (data || [])
      .filter((item) => item.name && !item.name.endsWith("/"))
      .map((item) => {
        const objectPath = `${folder}/${item.name}`;
        const { data: urlData } = supabase.storage
          .from(STORAGE_BUCKET)
          .getPublicUrl(objectPath);

        return {
          name: item.name,
          path: objectPath,
          publicUrl: urlData.publicUrl,
          size: item.metadata?.size ?? null,
          mimeType: item.metadata?.mimetype ?? null,
          updatedAt: item.updated_at || item.created_at || null,
        };
      });

    res.json({ bucket: STORAGE_BUCKET, folder, files });
  } catch (err) {
    next(err);
  }
});

// POST /api/storage/upload (admin: upload image or PDF to Supabase Storage)
router.post(
  "/upload",
  requireAdmin,
  requireSupabase,
  upload.single("file"),
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file provided under field 'file'." });
      }

      const folder = sanitizeFolder(req.body?.folder);
      const filename = sanitizeFilename(req.file.originalname);
      const objectPath = `${folder}/${filename}`;

      const { error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(objectPath, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: false,
        });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(objectPath);

      res.status(201).json({
        bucket: STORAGE_BUCKET,
        path: objectPath,
        publicUrl: urlData.publicUrl,
      });
    } catch (err) {
      next(err);
    }
  }
);

// DELETE /api/storage (admin: delete a file by path)
router.delete("/", requireAdmin, requireSupabase, async (req, res, next) => {
  try {
    const targetPath = String(req.body?.path || req.query.path || "").trim();
    if (!targetPath) {
      return res.status(400).json({ error: "File 'path' is required." });
    }

    const { error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .remove([targetPath]);

    if (error) throw error;

    res.json({ deleted: true, path: targetPath });
  } catch (err) {
    next(err);
  }
});

export default router;
