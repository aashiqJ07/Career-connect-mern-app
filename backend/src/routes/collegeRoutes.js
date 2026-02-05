// backend/src/routes/collegeRoutes.js

import express from "express";
import {
  getColleges,
  getCollegeById,
  addCollege,
  updateCollege,
  deleteCollege,
} from "../controllers/collegeController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Public
router.get("/", getColleges);
router.get("/:id", getCollegeById);

// Admin only (for now, just authMiddleware; later we’ll add role-based check)
router.post("/", authMiddleware, isAdmin, addCollege);
router.put("/:id", authMiddleware,isAdmin, updateCollege);
router.delete("/:id", authMiddleware, isAdmin,deleteCollege);

export default router;
