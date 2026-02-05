// backend/src/seed/collegeSeed.js

import mongoose from "mongoose";
import dotenv from "dotenv";
import College from "../models/college.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "career_guidance_db",
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("✅ Connected for seeding");

    await College.deleteMany();

    const colleges = [
      {
        name: "Government Science College",
        city: "Ahmedabad",
        state: "Gujarat",
        pincode: "380001",
        location: { lat: 23.0225, lng: 72.5714 },
        coursesOffered: [
          {
            courseName: "B.Sc Physics",
            eligibility: "12th Science",
            medium: "English",
            cutOff: 70,
          },
          {
            courseName: "B.Sc Chemistry",
            eligibility: "12th Science",
            medium: "English/Hindi",
            cutOff: 65,
          },
        ],
        facilities: { hostel: true, library: true, lab: true, internet: true },
        scholarships: [
          {
            title: "Merit Scholarship",
            description: "For students scoring above 85% in 12th board.",
            deadline: new Date("2025-07-01"),
          },
        ],
      },
      {
        name: "Government Commerce College",
        city: "Surat",
        state: "Gujarat",
        pincode: "395001",
        location: { lat: 21.1702, lng: 72.8311 },
        coursesOffered: [
          {
            courseName: "B.Com",
            eligibility: "12th Commerce/Science",
            medium: "Gujarati/English",
            cutOff: 60,
          },
          {
            courseName: "BBA",
            eligibility: "12th Any Stream",
            medium: "English",
            cutOff: 65,
          },
        ],
        facilities: { hostel: false, library: true, lab: false, internet: true },
        scholarships: [
          {
            title: "SC/ST Scholarship",
            description: "For eligible reserved category students.",
            deadline: new Date("2025-08-15"),
          },
        ],
      },
    ];

    await College.insertMany(colleges);

    console.log("✅ Colleges seeded successfully");
    mongoose.connection.close();
  })
  .catch((error) => console.error("❌ Seeding error:", error));
