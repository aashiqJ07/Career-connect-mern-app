// backend/src/models/Course.js

import mongoose from "mongoose";

// Schema for Course-to-Career mapping
const courseSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. "B.Sc. in Physics"
  stream: {
    type: String,
    enum: ["Science", "Commerce", "Arts", "Vocational"],
    required: true,
  },
  description: { type: String, default: "" },
  careers: [
    {
      title: { type: String, required: true }, // e.g. "Research Scientist"
      type: { type: String }, // e.g. "Job", "Higher Studies", "Exam"
      details: { type: String }, // e.g. "Can work in R&D, ISRO, Pharma companies"
    },
  ],
});

export default mongoose.model("Course", courseSchema);
