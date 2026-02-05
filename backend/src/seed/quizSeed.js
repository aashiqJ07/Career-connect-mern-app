// backend/src/seed/quizSeed.js

import mongoose from "mongoose";
import dotenv from "dotenv";
import QuizQuestion from "../models/QuizQuestion.js";

dotenv.config();

const seedQuestions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "career_guidance_db", // ✅ optional: custom DB name
    });

    console.log("✅ Connected to MongoDB for seeding");

    // Clear old questions
    await QuizQuestion.deleteMany();

    const questions = [
      {
        question: "Which activity do you enjoy the most?",
        options: [
          { text: "Solving science/maths problems", category: "Science" },
          { text: "Analyzing money and business ideas", category: "Commerce" },
          { text: "Writing stories, drawing, or performing arts", category: "Arts" },
          { text: "Doing hands-on practical work or repairing things", category: "Vocational" },
        ],
      },
      {
        question: "Which subject do you usually score best in?",
        options: [
          { text: "Physics/Maths/Biology", category: "Science" },
          { text: "Accounts/Economics", category: "Commerce" },
          { text: "History/Literature/Geography", category: "Arts" },
          { text: "Technical/Workshop subjects", category: "Vocational" },
        ],
      },
      {
        question: "What career excites you most?",
        options: [
          { text: "Doctor, Engineer, Scientist", category: "Science" },
          { text: "Entrepreneur, Accountant, Banker", category: "Commerce" },
          { text: "Teacher, Journalist, Designer, Social Worker", category: "Arts" },
          { text: "Electrician, Mechanic, Technician, Chef", category: "Vocational" },
        ],
      },
      {
        question: "How do you prefer solving problems?",
        options: [
          { text: "Using logic and experiments", category: "Science" },
          { text: "Finding financial or business solutions", category: "Commerce" },
          { text: "Thinking creatively and expressing ideas", category: "Arts" },
          { text: "Using tools and practical methods", category: "Vocational" },
        ],
      },
    ];

    await QuizQuestion.insertMany(questions);

    console.log("✅ Quiz questions seeded successfully");
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
};

seedQuestions();
