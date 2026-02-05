// backend/src/routes/resourceRoutes.js

import express from "express";
import multer from "multer";
import path from "path";
import {
  getResources,
  getResourceById,
  addResource,
  deleteResource,
} from "../controllers/resourceControllers.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "src/uploads/resources/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"));
  },
});
const upload = multer({ storage });

// Public routes
router.get("/", getResources);
router.get("/:id", getResourceById);

// Admin routes
router.post("/", authMiddleware, isAdmin, upload.single("file"), addResource);
router.delete("/:id", authMiddleware, isAdmin, deleteResource);

export default router;
