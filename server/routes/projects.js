import { Router } from "express";
import { requireAdmin } from "../middleware/adminAuth.js";
import { requireSupabase, supabase } from "../supabase.js";

const router = Router();

function formatProject(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    description: row.description,
    tags: Array.isArray(row.tags) ? row.tags : [],
    imageUrl: row.image_url || "",
    demoUrl: row.demo_url || "#",
    sourceUrl: row.source_url || "#",
    featured: Boolean(row.featured),
    displayOrder: row.display_order ?? 0,
    createdAt: row.created_at,
  };
}

function toSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// GET /api/projects (optionally ?featured=true)
router.get("/", requireSupabase, async (req, res, next) => {
  try {
    let query = supabase
      .from("projects")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (req.query.featured === "true") {
      query = query.eq("featured", true);
    }

    const { data, error } = await query;
    if (error) throw error;

    res.json({ projects: (data || []).map(formatProject) });
  } catch (err) {
    next(err);
  }
});

// POST /api/projects (admin)
router.post("/", requireAdmin, requireSupabase, async (req, res, next) => {
  try {
    const {
      slug,
      title,
      summary,
      description,
      tags = [],
      imageUrl = null,
      demoUrl = "#",
      sourceUrl = "#",
      featured = false,
      displayOrder = 0,
    } = req.body || {};

    if (!title || !summary || !description) {
      return res.status(400).json({
        error: "title, summary, and description are required.",
      });
    }

    const resolvedSlug = (slug ? toSlug(slug) : toSlug(title)) || `project-${Date.now()}`;

    const { data, error } = await supabase
      .from("projects")
      .insert([
        {
          slug: resolvedSlug,
          title: String(title).trim(),
          summary: String(summary).trim(),
          description: String(description).trim(),
          tags: Array.isArray(tags)
            ? tags.map((tag) => String(tag).trim()).filter(Boolean)
            : [],
          image_url: imageUrl ? String(imageUrl).trim() : null,
          demo_url: demoUrl ? String(demoUrl).trim() : "#",
          source_url: sourceUrl ? String(sourceUrl).trim() : "#",
          featured: Boolean(featured),
          display_order: Number.isFinite(Number(displayOrder))
            ? Number(displayOrder)
            : 0,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ project: formatProject(data) });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/projects/:id (admin)
router.delete("/:id", requireAdmin, requireSupabase, async (req, res, next) => {
  try {
    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", req.params.id);

    if (error) throw error;

    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;
