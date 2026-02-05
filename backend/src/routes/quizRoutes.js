// backend/src/routes/quizRoutes.js

import express from "express";
import { getQuizQuestions, submitQuiz } from "../controllers/quizController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// @route GET /api/quiz/questions
router.get("/questions", authMiddleware, getQuizQuestions);

// @route POST /api/quiz/submit
router.post("/submit", authMiddleware, submitQuiz);

export default router;
