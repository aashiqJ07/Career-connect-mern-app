// backend/src/routes/courseRoutes.js

import express from "express";
import {
  getCourses,
  getCourseById,
  addCourse,
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Public
router.get("/", getCourses);
router.get("/:id", getCourseById);

// Admin only (we’ll later add role-based check)
router.post("/", authMiddleware, isAdmin,addCourse);
router.put("/:id", authMiddleware, isAdmin,updateCourse);
router.delete("/:id", authMiddleware,isAdmin, deleteCourse);

export default router;
