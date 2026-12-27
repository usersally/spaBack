// ==================================================
// 1. SIMPLE ADMIN KEY CHECK
//    Protects GET /api/bookings without needing a login system
// ==================================================
export function requireAdminKey(req, res, next) {
  const adminKey = process.env.ADMIN_API_KEY;

  // If no key is configured in .env yet, allow in local dev
  if (!adminKey) return next();

  const providedKey = req.headers["x-admin-key"];
  if (providedKey !== adminKey) {
    return res.status(401).json({
      message: "Unauthorized: invalid or missing x-admin-key header",
    });
  }

  next();
}
