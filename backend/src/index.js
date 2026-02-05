// backend/src/index.js

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import path from "path";
import { fileURLToPath } from "url";
import quizRoutes from "./routes/quizRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import collegeRoutes from "./routes/collegeRoutes.js";
import timelineRoutes from "./routes/timelineRoutes.js";
import adminRoutes from "./routes/adminRoute.js";
import resourceRoutes from "./routes/resourceRoutes.js";
import { startReminderJob } from "./jobs/reminderJob.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/quiz", quizRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/colleges", collegeRoutes);
app.use("/api/timeline", timelineRoutes);
app.use("/api/admin", adminRoutes);
app.use("/uploads/resources", express.static(path.join(__dirname, "uploads/resources")));
app.use("/api/resources", resourceRoutes);


startReminderJob();
// __dirname fix for ES modules

// Serve static uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Career Guidance Platform API is running 🚀" });
});

// DB + Server
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "career_guidance_db",
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((error) => console.error("❌ MongoDB error:", error));
