// backend/src/controllers/userController.js

import User from "../models/User.js";

/**
 * Get logged-in user profile
 */
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password"); // exclude password
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    console.error("Get Profile Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Update user profile (name, interests, aptitude results)
 */
export const updateProfile = async (req, res) => {
  try {
    const { name, interests, aptitudeResults } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { $set: { name, interests, aptitudeResults } },
      { new: true }
    ).select("-password");

    res.json({ message: "Profile updated ✅", user: updatedUser });
  } catch (error) {
    console.error("Update Profile Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Upload profile picture
 */
export const uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { profilePic: `/uploads/${req.file.filename}` },
      { new: true }
    ).select("-password");

    res.json({
      message: "Profile picture uploaded ✅",
      profilePic: updatedUser.profilePic,
    });
  } catch (error) {
    console.error("Upload Pic Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
