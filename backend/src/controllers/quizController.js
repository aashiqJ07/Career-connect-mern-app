// backend/src/controllers/quizController.js

import QuizQuestion from "../models/QuizQuestion.js";
import User from "../models/User.js";

/**
 * Get all quiz questions
 */
export const getQuizQuestions = async (req, res) => {
  try {
    const questions = await QuizQuestion.find();
    res.json(questions);
  } catch (error) {
    console.error("Get Quiz Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Submit quiz answers
 * - Calculate score for each stream
 * - Save results in user profile
 * - Return recommended stream
 */
export const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body; // [{questionId, selectedOptionCategory}]

    if (!answers || answers.length === 0) {
      return res.status(400).json({ message: "No answers submitted" });
    }

    // Count scores
    let scores = { Science: 0, Commerce: 0, Arts: 0, Vocational: 0 };

    answers.forEach((ans) => {
      if (ans.selectedOptionCategory && scores[ans.selectedOptionCategory] !== undefined) {
        scores[ans.selectedOptionCategory] += 1;
      }
    });

    // Find top category
    const recommendedStream = Object.keys(scores).reduce((a, b) =>
      scores[a] > scores[b] ? a : b
    );

    // Save in user profile
    await User.findByIdAndUpdate(req.user.id, {
      aptitudeResults: scores,
      interests: [recommendedStream], // optionally update interests
    });

    res.json({
      message: "Quiz submitted successfully ✅",
      scores,
      recommendedStream,
    });
  } catch (error) {
    console.error("Submit Quiz Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
