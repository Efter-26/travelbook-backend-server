import { Router } from "express";
import { getDestinations, getDestination, createDestination, updateDestination, deleteDestination, getPopularDestinations, getDestinationsByCountry, searchDestinations } from "../controllers/destinations.controller.js";
import { authenticate } from "../middleware/auth.js";
import { authorize } from "../middleware/rbac.js";
const router = Router();
// Public routes
router.get("/", getDestinations);
router.get("/popular", getPopularDestinations);
router.get("/search", searchDestinations);
router.get("/country/:country", getDestinationsByCountry);
router.get("/:id", getDestination);
// Protected routes (Admin only)
router.post("/", authenticate, authorize('ADMIN', 'SUPER_ADMIN'), createDestination);
router.put("/:id", authenticate, authorize('ADMIN', 'SUPER_ADMIN'), updateDestination);
router.delete("/:id", authenticate, authorize('ADMIN', 'SUPER_ADMIN'), deleteDestination);
export default router;
//# sourceMappingURL=destinations.routes.js.map