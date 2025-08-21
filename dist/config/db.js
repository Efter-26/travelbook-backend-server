// src/config/db.ts
import mongoose from "mongoose";
import { env } from "./env.js";
export const connectDB = async () => {
    if (!env.MONGO_URI) {
        throw new Error("❌ MONGO_URI is not defined in environment variables");
    }
    try {
        await mongoose.connect(env.MONGO_URI, {
            dbName: process.env.DB_NAME || "travel_booking", // optional explicit name
        });
        console.log("✅ MongoDB connected successfully");
    }
    catch (error) {
        console.error("❌ MongoDB connection error:", error);
        process.exit(1);
    }
};
//# sourceMappingURL=db.js.map