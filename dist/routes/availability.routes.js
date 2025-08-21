import { Router } from "express";
import { updateHotelAvailability, updateFlightAvailability, bulkUpdateAvailability, getPartnerAvailability, setAvailabilityAlerts, getAvailabilityAlerts } from "../controllers/availability.controller.js";
import { authenticate } from "../middleware/auth.js";
import { authorize } from "../middleware/rbac.js";
const router = Router();
// Partner availability management (Partner only)
router.get("/partner", authenticate, authorize('PARTNER'), getPartnerAvailability);
router.put("/hotels/:id", authenticate, authorize('PARTNER', 'ADMIN', 'SUPER_ADMIN'), updateHotelAvailability);
router.put("/flights/:id", authenticate, authorize('PARTNER', 'ADMIN', 'SUPER_ADMIN'), updateFlightAvailability);
// Package availability route removed - not supported in new model
router.put("/bulk", authenticate, authorize('PARTNER'), bulkUpdateAvailability);
// Availability alerts (Partner only)
router.get("/alerts", authenticate, authorize('PARTNER'), getAvailabilityAlerts);
router.post("/alerts", authenticate, authorize('PARTNER'), setAvailabilityAlerts);
export default router;
//# sourceMappingURL=availability.routes.js.map