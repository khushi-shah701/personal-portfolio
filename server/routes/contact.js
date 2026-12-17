import { Router } from "express";
import { requireAdmin } from "../middleware/adminAuth.js";
import { requireSupabase, supabase } from "../supabase.js";

const router = Router();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/contact (public contact form submission)
router.post("/", requireSupabase, async (req, res, next) => {
  try {
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "").trim();
    const message = String(req.body?.message || "").trim();

    if (!name || !email || !message) {
      return res.status(400).json({
        error: "Name, email, and message are required.",
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    if (message.length > 5000) {
      return res.status(400).json({
        error: "Message must be 5000 characters or fewer.",
      });
    }

    const { data, error } = await supabase
      .from("contact_messages")
      .insert([{ name, email, message, status: "unread" }])
      .select("id, name, email, status, created_at")
      .single();

    if (error) throw error;

    res.status(201).json({
      saved: true,
      entry: data,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/contact (admin: list saved contact messages)
router.get("/", requireAdmin, requireSupabase, async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    res.json({ messages: data || [] });
  } catch (err) {
    next(err);
  }
});

export default router;
