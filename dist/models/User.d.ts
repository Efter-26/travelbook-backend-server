import mongoose, { Document } from "mongoose";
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
export declare const User: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, {}> & IUser & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=User.d.ts.map