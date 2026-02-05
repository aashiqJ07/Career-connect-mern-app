// backend/src/config/email.js

import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Create transporter
export const transporter = nodemailer.createTransport({
  service: "gmail", // you can also use Outlook, SMTP, etc.
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify connection
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Email config error:", error);
  } else {
    console.log("✅ Email server ready to send messages");
  }
});

/**
 * Helper function to send email
 */
export const sendEmail = async (to, subject, text, html) => {
  try {
    await transporter.sendMail({
      from: `"CareerConnect" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });
    console.log(`📩 Email sent to ${to}`);
  } catch (error) {
    console.error("❌ Email send error:", error);
  }
};
