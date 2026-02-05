// backend/src/models/College.js

import mongoose from "mongoose";

// Schema for government colleges
const collegeSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. "Govt Science College"
  city: { type: String, required: true },
  state: { type: String, required: true },
  pincode: { type: String },
  location: {
    lat: { type: Number, default: null },
    lng: { type: Number, default: null },
  },
  coursesOffered: [
    {
      courseName: { type: String, required: true }, // e.g. "B.Sc Physics"
      eligibility: { type: String }, // e.g. "12th Science"
      medium: { type: String }, // e.g. "English/Hindi"
      cutOff: { type: Number }, // example: 70 (%)
    },
  ],
  facilities: {
    hostel: { type: Boolean, default: false },
    library: { type: Boolean, default: false },
    lab: { type: Boolean, default: false },
    internet: { type: Boolean, default: false },
  },
  scholarships: [
    {
      title: { type: String },
      description: { type: String },
      deadline: { type: Date },
    },
  ],
});

export default mongoose.model("College", collegeSchema);
