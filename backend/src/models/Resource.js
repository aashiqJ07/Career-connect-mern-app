// backend/src/models/Resource.js

import mongoose from "mongoose";

// Schema for study resources (ebooks, pdfs, notes)
const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true }, // e.g. "Physics Notes Class 12"
  description: { type: String },
  category: {
    type: String,
    enum: ["Science", "Commerce", "Arts", "Vocational", "General"],
    default: "General",
  },
  fileUrl: { type: String, required: true }, // uploaded file path
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // who uploaded
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Resource", resourceSchema);
