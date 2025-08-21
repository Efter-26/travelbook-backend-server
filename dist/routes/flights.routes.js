import { Router } from "express";
import { getFlights, getFlight, createFlight, updateFlight, deleteFlight, searchFlights, getPartnerFlights, getAirlines } from "../controllers/flights.controller.js";
import { authenticate } from "../middleware/auth.js";
import { authorize } from "../middleware/rbac.js";
const router = Router();
// Public routes
router.get("/", getFlights);
router.get("/search", searchFlights);
router.get("/airlines", getAirlines);
router.get("/:id", getFlight);
// Protected routes (Partner/Admin only)
router.post("/", authenticate, authorize('PARTNER', 'ADMIN', 'SUPER_ADMIN'), createFlight);
router.put("/:id", authenticate, authorize('PARTNER', 'ADMIN', 'SUPER_ADMIN'), updateFlight);
router.delete("/:id", authenticate, authorize('PARTNER', 'ADMIN', 'SUPER_ADMIN'), deleteFlight);
// Partner routes
router.get("/partner/my-flights", authenticate, authorize('PARTNER'), getPartnerFlights);
export default router;
//# sourceMappingURL=flights.routes.js.map