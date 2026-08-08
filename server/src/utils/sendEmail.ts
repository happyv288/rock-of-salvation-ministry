import dotenv from "dotenv";

dotenv.config();

import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

console.log("Transport options:", transporter.options);

transporter.verify((err, success) => {
  if (err) {
    console.error(err);
  } else {
    console.log("SMTP Connected");
  }
});
