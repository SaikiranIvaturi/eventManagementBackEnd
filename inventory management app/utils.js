const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

// Helper: Send registration email
async function sendRegistrationEmail(email, eventName) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Event Registration Confirmation',
    text: `You have successfully registered for the event: ${eventName}`,
  });
}

module.exports = { sendRegistrationEmail };
