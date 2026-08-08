"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const User_1 = __importDefault(require("./models/User"));
dotenv_1.default.config();
const resetPassword = async () => {
    try {
        await mongoose_1.default.connect(process.env.MONGO_URI);
        const hashedPassword = await bcryptjs_1.default.hash("Admin1234", 10);
        await User_1.default.findOneAndUpdate({ email: "admin@rockofsalvation.org" }, { password: hashedPassword });
        console.log("✅ Admin password reset successfully.");
        process.exit(0);
    }
    catch (error) {
        console.error(error);
        process.exit(1);
    }
};
resetPassword();
