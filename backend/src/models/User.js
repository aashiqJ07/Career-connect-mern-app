// backend/src/models/User.js

import mongoose from "mongoose";

// Define user schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      match: [/.+\@.+\..+/, "Please fill a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
    profilePic: {
      type: String, // Will store image file path or URL
      default: "",
    },
    interests: {
      type: [String], // e.g. ["Science", "Coding"]
      default: [],
    },
    aptitudeResults: {
      type: Object, // Store quiz results
      default: {},
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true } // createdAt, updatedAt
);

// Export model
export default mongoose.model("User", userSchema);
