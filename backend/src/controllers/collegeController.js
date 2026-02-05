// backend/src/controllers/collegeController.js

import College from "../models/college.js";

/**
 * Get all colleges (optionally filter by city/state/pincode)
 */
export const getColleges = async (req, res) => {
  try {
    const { city, state, pincode } = req.query;
    let filter = {};

    if (city) filter.city = city;
    if (state) filter.state = state;
    if (pincode) filter.pincode = pincode;

    const colleges = await College.find(filter);
    res.json(colleges);
  } catch (error) {
    console.error("Get Colleges Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get a single college by ID
 */
export const getCollegeById = async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ message: "College not found" });
    res.json(college);
  } catch (error) {
    console.error("Get College Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Add new college
 */
export const addCollege = async (req, res) => {
  try {
    const newCollege = new College(req.body);
    await newCollege.save();
    res.status(201).json({ message: "College added ✅", college: newCollege });
  } catch (error) {
    console.error("Add College Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Update college
 */
export const updateCollege = async (req, res) => {
  try {
    const college = await College.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!college) return res.status(404).json({ message: "College not found" });
    res.json({ message: "College updated ✅", college });
  } catch (error) {
    console.error("Update College Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Delete college
 */
export const deleteCollege = async (req, res) => {
  try {
    const college = await College.findByIdAndDelete(req.params.id);
    if (!college) return res.status(404).json({ message: "College not found" });
    res.json({ message: "College deleted ✅" });
  } catch (error) {
    console.error("Delete College Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
