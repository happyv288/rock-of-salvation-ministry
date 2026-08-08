import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User";

dotenv.config();

const resetPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);

    const hashedPassword = await bcrypt.hash("Admin1234", 10);

    await User.findOneAndUpdate(
      { email: "admin@rockofsalvation.org" },
      { password: hashedPassword },
    );

    console.log("✅ Admin password reset successfully.");
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

resetPassword();
