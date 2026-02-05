// backend/src/controllers/timelineController.js

import TimelineEvent from "../models/TimeLineEvent.js";

/**
 * Get all timeline events
 * (optional query: filter by type)
 */
export const getEvents = async (req, res) => {
  try {
    const { type } = req.query;
    let filter = {};
    if (type) filter.type = type;

    const events = await TimelineEvent.find(filter).sort({ startDate: 1 });
    res.json(events);
  } catch (error) {
    console.error("Get Events Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get single event
 */
export const getEventById = async (req, res) => {
  try {
    const event = await TimelineEvent.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (error) {
    console.error("Get Event Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Add event
 */
export const addEvent = async (req, res) => {
  try {
    const newEvent = new TimelineEvent(req.body);
    await newEvent.save();
    res.status(201).json({ message: "Event added ✅", event: newEvent });
  } catch (error) {
    console.error("Add Event Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Update event
 */
export const updateEvent = async (req, res) => {
  try {
    const event = await TimelineEvent.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event updated ✅", event });
  } catch (error) {
    console.error("Update Event Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Admin: Delete event
 */
export const deleteEvent = async (req, res) => {
  try {
    const event = await TimelineEvent.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json({ message: "Event deleted ✅" });
  } catch (error) {
    console.error("Delete Event Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
