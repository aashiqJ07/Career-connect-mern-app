// backend/src/middlewares/adminMiddleware.js

/**
 * Middleware to allow only admin users
 */
export const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }
  next();
};
