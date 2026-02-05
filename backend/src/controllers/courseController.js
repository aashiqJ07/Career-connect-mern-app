// backend/src/controllers/courseController.js

import Course from "../models/Course.js";

/**
 * Get all courses
 */
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    console.error("Get Courses Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get single course by ID
 */
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (error) {
    console.error("Get Course Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Add a new course
 */
export const addCourse = async (req, res) => {
  try {
    const { name, stream, description, careers } = req.body;

    const newCourse = new Course({ name, stream, description, careers });
    await newCourse.save();

    res.status(201).json({ message: "Course added ✅", course: newCourse });
  } catch (error) {
    console.error("Add Course Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Update a course
 */
export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course updated ✅", course });
  } catch (error) {
    console.error("Update Course Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Delete a course
 */
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course deleted ✅" });
  } catch (error) {
    console.error("Delete Course Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
