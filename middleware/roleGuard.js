function requireRoles(...allowed) {
  return function (req, res, next) {
    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const userRole = req.user.role; // 🔥 STRING: "admin" or "user"

    const hasAccess = allowed.includes(userRole);
    if (!hasAccess) {
      return res.status(403).json({
        message: "Эрх хүрэлцэхгүй байна"
      });
    }

    next();
  };
}

module.exports = { requireRoles };
