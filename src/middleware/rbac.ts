import type { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

export const requireRoles = (...roles: Array<"SUPER_ADMIN"|"ADMIN"|"PARTNER"|"CUSTOMER">) =>
  (req: Request, res: Response, next: NextFunction) => {
    const role = req.user?.role;
    if (!role || !roles.includes(role)) {
      return res.status(StatusCodes.FORBIDDEN).json({ message: "Forbidden" });
    }
    next();
  };

export const authorize = (...roles: Array<"SUPER_ADMIN"|"ADMIN"|"PARTNER"|"CUSTOMER">) =>
  (req: Request, res: Response, next: NextFunction) => {
    const role = req.user?.role;
    if (!role || !roles.includes(role)) {
      return res.status(StatusCodes.FORBIDDEN).json({ message: "Forbidden" });
    }
    next();
  };
