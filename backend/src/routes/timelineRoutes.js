// backend/src/routes/timelineRoutes.js

import express from "express";
import {
  getEvents,
  getEventById,
  addEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/timeController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getEvents);
router.get("/:id", getEventById);

// Admin (protected for now with authMiddleware)
router.post("/", authMiddleware,isAdmin, addEvent);
router.put("/:id", authMiddleware, isAdmin, updateEvent);
router.delete("/:id", authMiddleware,isAdmin,  deleteEvent);

export default router;
