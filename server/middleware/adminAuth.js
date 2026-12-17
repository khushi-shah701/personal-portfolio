export function requireAdmin(req, res, next) {
  const configuredKey = process.env.ADMIN_API_KEY?.trim();

  if (!configuredKey) {
    return res.status(500).json({
      error: "ADMIN_API_KEY is not configured on the server.",
    });
  }

  const providedKey = req.header("x-admin-key");
  if (!providedKey || providedKey !== configuredKey) {
    return res.status(401).json({ error: "Unauthorized: invalid admin key." });
  }

  return next();
}
