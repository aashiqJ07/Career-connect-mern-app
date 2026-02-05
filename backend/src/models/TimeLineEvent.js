// backend/src/models/TimelineEvent.js

import mongoose from "mongoose";

// Schema for important events (admissions, scholarships, exams)
const timelineEventSchema = new mongoose.Schema({
  title: { type: String, required: true }, // e.g. "B.Sc Admissions Start"
  description: { type: String },
  type: {
    type: String,
    enum: ["Admission", "Scholarship", "Exam", "Counseling"],
    required: true,
  },
  startDate: { type: Date, required: true }, // When it starts
  endDate: { type: Date, required: true }, // When it ends
});

export default mongoose.model("TimelineEvent", timelineEventSchema);
