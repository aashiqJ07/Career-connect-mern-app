// backend/src/controllers/resourceController.js

import Resource from "../models/Resource.js";

/**
 * Get all resources (optional filter by category)
 */
export const getResources = async (req, res) => {
  try {
    const { category } = req.query;
    let filter = {};
    if (category) filter.category = category;

    const resources = await Resource.find(filter).populate("uploadedBy", "name email");
    res.json(resources);
  } catch (error) {
    console.error("Get Resources Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get single resource
 */
export const getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id).populate("uploadedBy", "name email");
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json(resource);
  } catch (error) {
    console.error("Get Resource Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Upload new resource
 */
export const addResource = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const { title, description, category } = req.body;

    const newResource = new Resource({
      title,
      description,
      category,
      fileUrl: `/uploads/resources/${req.file.filename}`,
      uploadedBy: req.user.id,
    });

    await newResource.save();

    res.status(201).json({ message: "Resource uploaded ✅", resource: newResource });
  } catch (error) {
    console.error("Add Resource Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Delete resource
 */
export const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json({ message: "Resource deleted ✅" });
  } catch (error) {
    console.error("Delete Resource Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
