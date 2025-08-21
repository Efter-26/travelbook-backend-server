import mongoose, { Document } from "mongoose";
export interface IRefreshToken extends Document {
    user: mongoose.Types.ObjectId;
    tokenId: string;
    tokenHash: string;
    revokedAt?: Date;
    expiresAt: Date;
}
export declare const RefreshToken: mongoose.Model<IRefreshToken, {}, {}, {}, mongoose.Document<unknown, {}, IRefreshToken, {}, {}> & IRefreshToken & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=RefreshToken.d.ts.map