import type { Request, Response, NextFunction } from "express";
import { verifyAccess } from "../utils/jwt.js";
import { StatusCodes } from "http-status-codes";

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
        const header = req.headers.authorization;
        if (!header?.startsWith("Bearer ")) {
            return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Missing token" });
        }
        const token = header.split(" ")[1];
        if (!token) {
            return res
                .status(StatusCodes.UNAUTHORIZED)
                .json({ message: "Missing token" });
        }
        try {
            const payload = verifyAccess(token);
            //console.log("Authenticated user:", payload.sub);
            req.user = { sub: payload.sub as string, role: payload.role as any, id: payload.sub as string };
            return next();
        } catch {
            return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Invalid token" });
        }
    };
