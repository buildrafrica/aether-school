/**
 * Import function triggers from their respective submodules:
 *
 * import {onCall} from "firebase-functions/v2/https";
 * import {onDocumentWritten} from "firebase-functions/v2/firestore";
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import * as nodemailer from "nodemailer";

admin.initializeApp();

// To configure this function, you need to set your SMTP credentials as environment variables.
// Run these commands in your terminal, replacing the placeholders with your actual credentials:
// firebase functions:config:set smtp.user="YOUR_GMAIL_ADDRESS"
// firebase functions:config:set smtp.pass="YOUR_GMAIL_APP_PASSWORD"
//
// IMPORTANT: You must generate an "App Password" for your Google account, do not use your regular password.
// See: https://support.google.com/accounts/answer/185833

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: functions.config().smtp.user,
    pass: functions.config().smtp.pass,
  },
});

exports.sendWelcomeEmail = functions.firestore
  .document("waitlist/{docId}")
  .onCreate(async (snap, context) => {
    const data = snap.data();
    if (!data || !data.email) {
      console.log("No email found in document:", context.params.docId);
      return;
    }

    const email = data.email;
    const mailOptions = {
      from: "Aether <hello@aether.com>", // You can use a friendly name
      to: email,
      subject: "✅ You’re on the waitlist!",
      html: `
        <p>Hey there,</p>
        <p>You’ve joined a growing network of future-facing designers building something new.</p>
        <p>While you wait:</p>
        <ul>
          <li>Follow us on <a href="#">X/Twitter</a></li>
          <li>Explore the Aether ecosystem</li>
        </ul>
        <p>Keep an eye out for your Horizon Studio invite 👀</p>
        <p>Stay close. We launch soon.</p>
        <p>— Team Aether</p>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log("Welcome email sent to:", email);
    } catch (error) {
      console.error("Error sending email:", error);
    }
  });
