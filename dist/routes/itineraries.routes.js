import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { createItinerary, getMyItineraries, getItinerary, updateItinerary, deleteItinerary, addDay, addActivity, updateActivity, deleteActivity, reorderActivities, shareItinerary, generateQRCode, getPublicItinerary, exportPDF } from "../controllers/itineraries.controller.js";
const router = Router();
// Public routes
router.get("/public/:shareId", getPublicItinerary);
// Authenticated routes
router.use(authenticate);
// Core Itinerary CRUD operations
router.post("/", createItinerary);
router.get("/my-itineraries", getMyItineraries);
router.get("/:id", getItinerary);
router.put("/:id", updateItinerary);
router.delete("/:id", deleteItinerary);
// Day management
router.post("/:id/days", addDay);
// Activity management (core requirement)
router.post("/:id/days/:dayNumber/activities", addActivity);
router.put("/:id/days/:dayNumber/activities/:activityId", updateActivity);
router.delete("/:id/days/:dayNumber/activities/:activityId", deleteActivity);
router.put("/:id/days/:dayNumber/activities/reorder", reorderActivities);
// Sharing and export (core requirements)
router.post("/:id/share", shareItinerary);
router.post("/:id/qr-code", generateQRCode);
router.post("/:id/export/pdf", exportPDF);
export default router;
//# sourceMappingURL=itineraries.routes.js.map