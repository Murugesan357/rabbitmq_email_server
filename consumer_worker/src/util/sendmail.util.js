import nodemailer from 'nodemailer';
import { EMAIL_TEMPLATES } from '../config/constants.js';

export const sendEmail = async ({ to, subject, body }) => {

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    html: EMAIL_TEMPLATES[body] ?? EMAIL_TEMPLATES.offers
  });

  console.log(`✅ Email sent to ${to}`);
};
