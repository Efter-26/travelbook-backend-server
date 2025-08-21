import { Request, Response } from "express";
export declare const createItinerary: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const getMyItineraries: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const getItinerary: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const updateItinerary: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const deleteItinerary: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const addDay: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const addActivity: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const updateActivity: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const deleteActivity: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const reorderActivities: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const shareItinerary: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const getPublicItinerary: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const generateQRCode: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
export declare const exportPDF: (req: Request, res: Response, next: import("express").NextFunction) => Promise<any>;
//# sourceMappingURL=itineraries.controller.d.ts.map