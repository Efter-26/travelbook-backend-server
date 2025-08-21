import type { Request, Response } from "express";
export declare const register: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const login: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const refresh: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const logout: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const verifyEmail: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const forgotPassword: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const resetPassword: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
//# sourceMappingURL=auth.controller.d.ts.map