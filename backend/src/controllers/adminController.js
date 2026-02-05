// backend/src/controllers/adminController.js

import User from "../models/User.js";
import College from "../models/college.js";
import Course from "../models/Course.js";
import Resource from "../models/Resource.js";
import TimelineEvent from "../models/TimeLineEvent.js";

/**
 * Get all users
 */
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    console.error("Get Users Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Promote user to admin
 */
export const makeAdmin = async (req, res) => {
  try {
    const { userId } = req.params;
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { role: "admin" },
      { new: true }
    ).select("-password");

    if (!updatedUser) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User promoted to admin ✅", user: updatedUser });
  } catch (error) {
    console.error("Make Admin Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get simple analytics
 */
export const getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAdmins = await User.countDocuments({ role: "admin" });
    res.json({ totalUsers, totalAdmins });
  } catch (error) {
    console.error("Analytics Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
export const getDetailedAnalytics = async (req, res) => {
  try {
    // Users
    const totalUsers = await User.countDocuments();
    const totalAdmins = await User.countDocuments({ role: "admin" });
    const totalStudents = totalUsers - totalAdmins;

    // Colleges
    const totalColleges = await College.countDocuments();

    // Courses
    const totalCourses = await Course.countDocuments();

    // Resources
    const totalResources = await Resource.countDocuments();

    // Upcoming events (30 days)
    const today = new Date();
    const upcoming = new Date();
    upcoming.setDate(today.getDate() + 30);
    const upcomingEvents = await TimelineEvent.countDocuments({
      startDate: { $gte: today, $lte: upcoming },
    });

    // Quiz participation (students with aptitudeResults not empty)
    const quizParticipants = await User.countDocuments({
      "aptitudeResults.Science": { $exists: true },
    });

    res.json({
      users: { total: totalUsers, students: totalStudents, admins: totalAdmins },
      colleges: totalColleges,
      courses: totalCourses,
      resources: totalResources,
      events: { upcoming: upcomingEvents },
      quiz: { participants: quizParticipants },
    });
  } catch (error) {
    console.error("Analytics Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};