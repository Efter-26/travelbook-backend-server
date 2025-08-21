import mongoose, { Schema } from "mongoose";
const refreshTokenSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    tokenId: { type: String, required: true, index: true },
    tokenHash: { type: String, required: true },
    revokedAt: Date,
    expiresAt: { type: Date, required: true }
}, { timestamps: true });
refreshTokenSchema.index({ user: 1, tokenId: 1 }, { unique: true });
export const RefreshToken = mongoose.model("RefreshToken", refreshTokenSchema);
//# sourceMappingURL=RefreshToken.js.map