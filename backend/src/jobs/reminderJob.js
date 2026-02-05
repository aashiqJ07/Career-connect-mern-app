// backend/src/jobs/reminderJob.js

import cron from "node-cron";
import TimelineEvent from "../models/TimeLineEvent.js";
import User from "../models/User.js";
import { sendEmail } from "../config/email.js";

/**
 * Daily job: check for upcoming events and send reminders
 */
export const startReminderJob = () => {
  // Run every day at 9 AM
  cron.schedule("0 9 * * *", async () => {
    console.log("⏰ Running reminder job...");

    const today = new Date();
    const upcomingDate = new Date();
    upcomingDate.setDate(today.getDate() + 3); // 3 days ahead

    try {
      // Find events starting in the next 3 days
      const events = await TimelineEvent.find({
        startDate: { $gte: today, $lte: upcomingDate },
      });

      if (events.length === 0) {
        console.log("ℹ️ No upcoming events in next 3 days");
        return;
      }

      // Fetch all users (only students, not admins)
      const users = await User.find({ role: "user" }).select("email name");

      // Send emails
      for (const event of events) {
        for (const user of users) {
          const subject = `Reminder: ${event.title} starts soon!`;
          const text = `Hello ${user.name},\n\nDon't forget: ${event.title} is starting on ${event.startDate.toDateString()}.\n\nDetails: ${event.description}\n\n- CareerConnect Team`;
          const html = `
            <h2>📢 Reminder: ${event.title}</h2>
            <p><strong>Date:</strong> ${event.startDate.toDateString()}</p>
            <p>${event.description}</p>
            <br/>
            <p>Best wishes,<br/>CareerConnect Team</p>
          `;

          await sendEmail(user.email, subject, text, html);
        }
      }
    } catch (error) {
      console.error("❌ Reminder job error:", error);
    }
  });
};
