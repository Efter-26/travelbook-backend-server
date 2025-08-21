import { Router } from "express";
import { getHotels, getHotel, createHotel, updateHotel, deleteHotel, getHotelsByDestination, searchHotels, getPartnerHotels } from "../controllers/hotels.controller.js";
import { authenticate } from "../middleware/auth.js";
import { authorize } from "../middleware/rbac.js";
const router = Router();
// Public routes
router.get("/", getHotels);
router.get("/search", searchHotels);
router.get("/destination/:destinationId", getHotelsByDestination);
router.get("/:id", getHotel);
// Protected routes (Partner/Admin only)
router.post("/", authenticate, authorize('PARTNER', 'ADMIN', 'SUPER_ADMIN'), createHotel);
router.put("/:id", authenticate, authorize('PARTNER', 'ADMIN', 'SUPER_ADMIN'), updateHotel);
router.delete("/:id", authenticate, authorize('PARTNER', 'ADMIN', 'SUPER_ADMIN'), deleteHotel);
// Partner routes
router.get("/partner/my-hotels", authenticate, authorize('PARTNER'), getPartnerHotels);
export default router;
//# sourceMappingURL=hotels.routes.js.map