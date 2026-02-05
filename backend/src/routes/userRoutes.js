// backend/src/routes/userRoutes.js

import express from "express";
import {
  getProfile,
  updateProfile,
  uploadProfilePic,
} from "../controllers/userController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import multer from "multer";
import path from "path";

const router = express.Router();

// Setup multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "src/uploads/"); // store in /uploads folder
  },
  filename: (req, file, cb) => {
    cb(
      null,
      req.user.id + "-" + Date.now() + path.extname(file.originalname) // unique filename
    );
  },
});

const upload = multer({ storage });

// Routes
router.get("/me", authMiddleware, getProfile); // GET profile
router.put("/me", authMiddleware, updateProfile); // Update profile
router.post(
  "/me/upload-pic",
  authMiddleware,
  upload.single("profilePic"),
  uploadProfilePic
); // Upload profile pic

export default router;
