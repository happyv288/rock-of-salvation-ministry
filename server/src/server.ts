import dotenv from "dotenv";

import path from "path";

dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
});
console.log("SMTP_USER =", JSON.stringify(process.env.SMTP_USER));

console.log("SERVER ENV:", {
  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_PORT: process.env.SMTP_PORT,
  SMTP_USER: process.env.SMTP_USER,
});
import app from "./app";
import connectDB from "./config/db";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`
====================================
🚀 Rock of Salvation API Started
🌍 http://localhost:${PORT}
====================================
`);
  });
};

startServer();
