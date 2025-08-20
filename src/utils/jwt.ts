import jwt, { type JwtPayload, type Secret, type SignOptions } from "jsonwebtoken";
import crypto from "crypto";
import { env } from "../config/env.js";

// Ensure secrets exist
if (!env.JWT_ACCESS_SECRET || !env.JWT_REFRESH_SECRET) {
  throw new Error("JWT secrets are not defined in environment variables");
}

const accessSecret: Secret = env.JWT_ACCESS_SECRET;
const refreshSecret: Secret = env.JWT_REFRESH_SECRET;

// Payload types
type AccessTokenPayload = { sub: string; role: string };
type RefreshTokenPayload = { sub: string; role: string; tokenId: string };

// Sign access token
export const signAccessToken = (userId: string, role: string): string => {
  const payload: AccessTokenPayload = { sub: userId, role };
  const options: SignOptions = { expiresIn: env.JWT_ACCESS_EXPIRES as unknown as number }; // string is safe now
  return jwt.sign(payload, accessSecret, options);
};

// Create refresh token
export const createRefreshToken = (
  userId: string,
  role: string
): { token: string; tokenId: string } => {
  const tokenId = crypto.randomUUID();
  const payload: RefreshTokenPayload = { sub: userId, role, tokenId };
  const options: SignOptions = { expiresIn: env.JWT_REFRESH_EXPIRES as unknown as number }; // string is safe now
  const token = jwt.sign(payload, refreshSecret, options);
  return { token, tokenId };
};

// Verify tokens
export const verifyAccess = (token: string): JwtPayload => {
  return jwt.verify(token, accessSecret) as JwtPayload;
};

export const verifyRefresh = (token: string): JwtPayload => {
  return jwt.verify(token, refreshSecret) as JwtPayload;
};
