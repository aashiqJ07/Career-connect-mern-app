// backend/src/routes/adminRoutes.js

import express from "express";
import { getAllUsers, makeAdmin, getAnalytics } from "../controllers/adminController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/adminMiddleware.js";
import { getDetailedAnalytics } from "../controllers/adminController.js";


const router = express.Router();

// Admin-only routes
router.get("/users", authMiddleware, isAdmin, getAllUsers);
router.put("/make-admin/:userId", authMiddleware, isAdmin, makeAdmin);
router.get("/analytics", authMiddleware, isAdmin, getAnalytics);
router.get("/dashboard", authMiddleware, isAdmin, getDetailedAnalytics);

export default router;
