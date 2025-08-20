import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";

export type Role = "SUPER_ADMIN" | "ADMIN" | "PARTNER" | "CUSTOMER";

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  phone?: string;
  emailVerified: boolean;
  loyaltyPoints: number;
  comparePassword(plain: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true, lowercase: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["SUPER_ADMIN","ADMIN","PARTNER","CUSTOMER"], default: "CUSTOMER" },
    phone: String,
    emailVerified: { type: Boolean, default: false },
    loyaltyPoints: { type: Number, default: 0 }
  },
  { timestamps: true }
);

userSchema.methods.comparePassword = async function (plain: string) {
  return bcrypt.compare(plain, this.passwordHash);
};

export const User = mongoose.model<IUser>("User", userSchema);
