import crypto from "crypto";
import { StatusCodes } from "http-status-codes";
import bcrypt from "bcryptjs";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/User.js";
import { RefreshToken } from "../models/RefreshToken.js";
import { signAccessToken, createRefreshToken, verifyRefresh } from "../utils/jwt.js";
import { sendMail } from "../config/mail.js";
const hash = (s) => crypto.createHash("sha256").update(s).digest("hex");
export const register = asyncHandler(async (req, res) => {
    const { name, email, password, role } = req.body;
    const existing = await User.findOne({ email });
    if (existing)
        return res.status(StatusCodes.CONFLICT).json({ message: "Email already in use" });
    const passwordHash = await bcrypt.hash(password, 10);
    // Default to CUSTOMER role if no role is provided
    const userRole = role || 'CUSTOMER';
    const user = await User.create({ name, email, passwordHash, role: userRole });
    // send verification email (simple link placeholder)
    await sendMail({
        to: email,
        subject: "Verify your email",
        html: `<p>Hello ${name}, please verify your email.</p>`
    });
    res.status(StatusCodes.CREATED).json({
        success: true,
        message: "User registered successfully",
        data: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
        }
    });
});
export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Invalid credentials" });
    }
    const accessToken = signAccessToken(user.id, user.role);
    const { token: refreshToken, tokenId } = createRefreshToken(user.id, user.role);
    // save hashed refresh token for rotation/blacklist
    const decoded = verifyRefresh(refreshToken);
    await RefreshToken.create({
        user: user._id,
        tokenId,
        tokenHash: hash(refreshToken),
        expiresAt: new Date(decoded.exp * 1000)
    });
    res.json({
        message: "Login successful",
        accessToken, // <-- Client will send this for protected routes
        refreshToken, // <-- Used to get new access token when expired
        refreshTokenId: tokenId,
        role: user.role // <-- Include user role in response
    });
});
export const refresh = asyncHandler(async (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken)
        return res.status(StatusCodes.BAD_REQUEST).json({ message: "Missing refresh token" });
    let payload;
    try {
        payload = verifyRefresh(refreshToken);
    }
    catch {
        return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Invalid refresh token" });
    }
    // check against DB + rotation
    const existing = await RefreshToken.findOne({ tokenId: payload.tokenId, user: payload.sub });
    if (!existing || existing.revokedAt) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Refresh token revoked" });
    }
    if (existing.tokenHash !== hash(refreshToken)) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Refresh token mismatch" });
    }
    // rotate: revoke current, issue new
    existing.revokedAt = new Date();
    await existing.save();
    const newAccess = signAccessToken(payload.sub, payload.role);
    const { token: newRefresh, tokenId: newTokenId } = createRefreshToken(payload.sub, payload.role);
    const decoded = verifyRefresh(newRefresh);
    await RefreshToken.create({
        user: payload.sub,
        tokenId: newTokenId,
        tokenHash: hash(newRefresh),
        expiresAt: new Date(decoded.exp * 1000)
    });
    res.json({
        accessToken: newAccess,
        refreshToken: newRefresh,
        role: payload.role // <-- Include user role in response
    });
});
export const logout = asyncHandler(async (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken)
        return res.status(StatusCodes.BAD_REQUEST).json({ message: "Missing refresh token" });
    let payload;
    try {
        payload = verifyRefresh(refreshToken);
    }
    catch {
        return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Invalid refresh token" });
    }
    await RefreshToken.updateOne({ tokenId: payload.tokenId, user: payload.sub }, { $set: { revokedAt: new Date() } });
    res.json({ message: "Logged out" });
});
export const verifyEmail = asyncHandler(async (_req, res) => {
    // In real app: token via email link. Here: placeholder success.
    res.json({ message: "Email verified (placeholder)" });
});
export const forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (user) {
        await sendMail({
            to: email,
            subject: "Reset your password",
            html: `<p>Password reset link (placeholder)</p>`
        });
    }
    res.json({ message: "If the email exists, a reset link was sent." });
});
export const resetPassword = asyncHandler(async (req, res) => {
    const { email, newPassword } = req.body; // In real app: verify reset token
    const user = await User.findOne({ email });
    if (!user)
        return res.status(StatusCodes.NOT_FOUND).json({ message: "User not found" });
    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: "Password updated" });
});
//# sourceMappingURL=auth.controller.js.map