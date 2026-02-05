// backend/src/seed/courseSeed.js

import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "../models/Course.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "career_guidance_db",
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("✅ Connected for seeding");

    await Course.deleteMany();

    const courses = [
      {
        name: "B.Sc. in Physics",
        stream: "Science",
        description: "A degree focusing on physical sciences, experiments, and research.",
        careers: [
          {
            title: "Research Scientist",
            type: "Job",
            details: "Work in R&D, ISRO, DRDO, Pharma, or private labs.",
          },
          {
            title: "M.Sc. Physics",
            type: "Higher Studies",
            details: "Can pursue M.Sc. for deeper specialization.",
          },
          {
            title: "UPSC / GATE / NET",
            type: "Exam",
            details: "Eligible for competitive exams for govt & research.",
          },
        ],
      },
      {
        name: "B.Com",
        stream: "Commerce",
        description: "Commerce degree covering accounting, finance, and business.",
        careers: [
          {
            title: "Chartered Accountant (CA)",
            type: "Professional Course",
            details: "Specialize in accounting, taxation, auditing.",
          },
          {
            title: "Banking Jobs",
            type: "Job",
            details: "Apply for IBPS/SBI exams, private banks.",
          },
          {
            title: "MBA",
            type: "Higher Studies",
            details: "Pursue MBA for management career paths.",
          },
        ],
      },
      {
        name: "B.A. in English",
        stream: "Arts",
        description: "Degree in literature, communication, and cultural studies.",
        careers: [
          {
            title: "Journalist/Writer",
            type: "Job",
            details: "Work in media, content writing, publishing.",
          },
          {
            title: "Civil Services",
            type: "Exam",
            details: "Prepare for UPSC, State PSC exams.",
          },
          {
            title: "M.A. English",
            type: "Higher Studies",
            details: "Specialize further, eligible for teaching.",
          },
        ],
      },
    ];

    await Course.insertMany(courses);

    console.log("✅ Courses seeded successfully");
    mongoose.connection.close();
  })
  .catch((error) => console.error("❌ Seeding error:", error));
