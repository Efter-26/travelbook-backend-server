import jwt from "jsonwebtoken";
import crypto from "crypto";
import { env } from "../config/env.js";
// Ensure secrets exist
if (!env.JWT_ACCESS_SECRET || !env.JWT_REFRESH_SECRET) {
    throw new Error("JWT secrets are not defined in environment variables");
}
const accessSecret = env.JWT_ACCESS_SECRET;
const refreshSecret = env.JWT_REFRESH_SECRET;
// Sign access token
export const signAccessToken = (userId, role) => {
    const payload = { sub: userId, role };
    const options = { expiresIn: env.JWT_ACCESS_EXPIRES }; // string is safe now
    return jwt.sign(payload, accessSecret, options);
};
// Create refresh token
export const createRefreshToken = (userId, role) => {
    const tokenId = crypto.randomUUID();
    const payload = { sub: userId, role, tokenId };
    const options = { expiresIn: env.JWT_REFRESH_EXPIRES }; // string is safe now
    const token = jwt.sign(payload, refreshSecret, options);
    return { token, tokenId };
};
// Verify tokens
export const verifyAccess = (token) => {
    return jwt.verify(token, accessSecret);
};
export const verifyRefresh = (token) => {
    return jwt.verify(token, refreshSecret);
};
//# sourceMappingURL=jwt.js.map