// backend/src/models/QuizQuestion.js

import mongoose from "mongoose";

// Schema for aptitude quiz questions
const quizQuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },
  options: [
    {
      text: { type: String, required: true }, // e.g. "I like solving math problems"
      category: {
        type: String,
        enum: ["Science", "Commerce", "Arts", "Vocational"], // Which stream it relates to
        required: true,
      },
    },
  ],
});

export default mongoose.model("QuizQuestion", quizQuestionSchema);
