import mongoose, { Schema } from "mongoose";
import bcrypt from "bcryptjs";
const userSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true, lowercase: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["SUPER_ADMIN", "ADMIN", "PARTNER", "CUSTOMER"], default: "CUSTOMER" },
    phone: String,
    emailVerified: { type: Boolean, default: false },
    loyaltyPoints: { type: Number, default: 0 }
}, { timestamps: true });
userSchema.methods.comparePassword = async function (plain) {
    return bcrypt.compare(plain, this.passwordHash);
};
export const User = mongoose.model("User", userSchema);
//# sourceMappingURL=User.js.map