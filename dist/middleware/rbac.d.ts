import type { Request, Response, NextFunction } from "express";
export declare const requireRoles: (...roles: Array<"SUPER_ADMIN" | "ADMIN" | "PARTNER" | "CUSTOMER">) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const authorize: (...roles: Array<"SUPER_ADMIN" | "ADMIN" | "PARTNER" | "CUSTOMER">) => (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=rbac.d.ts.map