import "express";

declare global {
  namespace Express {
    interface UserJWTPayload {
      sub: string;
      role: "SUPER_ADMIN" | "ADMIN" | "PARTNER" | "CUSTOMER";
      id?: string; // alias for sub
      name?: string;
      email?: string;
    }
    interface Request {
      user?: UserJWTPayload;
      tokenId?: string; // refresh token id for rotation
    }
  }
}
