// backend/src/seed/timelineSeed.js

import mongoose from "mongoose";
import dotenv from "dotenv";
import TimelineEvent from "../models/TimeLineEvent.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "career_guidance_db",
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("✅ Connected for seeding");

    await TimelineEvent.deleteMany();

    const events = [
      {
        title: "B.Sc Admission 2025",
        description: "Government Science College admission window",
        type: "Admission",
        startDate: new Date("2025-06-01"),
        endDate: new Date("2025-06-30"),
      },
      {
        title: "National Merit Scholarship",
        description: "Apply for scholarships for students scoring above 85%",
        type: "Scholarship",
        startDate: new Date("2025-07-01"),
        endDate: new Date("2025-07-31"),
      },
      {
        title: "UPSC Preliminary Exam",
        description: "Civil Services Preliminary Exam Date",
        type: "Exam",
        startDate: new Date("2025-06-15"),
        endDate: new Date("2025-06-15"),
      },
    ];

    await TimelineEvent.insertMany(events);

    console.log("✅ Timeline events seeded successfully");
    mongoose.connection.close();
  })
  .catch((error) => console.error("❌ Seeding error:", error));
