import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { requireRoles } from "../middleware/rbac.js";
import { getPromotions, getPromotion, createPromotion, updatePromotion, deletePromotion } from "../controllers/promotions.controller.js";
const router = Router();
// Get all promotions (public)
router.get("/", getPromotions);
// Get single promotion (public)
router.get("/:id", getPromotion);
// Admin/Super admin routes
router.post("/", authenticate, requireRoles("ADMIN", "SUPER_ADMIN"), createPromotion);
router.put("/:id", authenticate, requireRoles("ADMIN", "SUPER_ADMIN"), updatePromotion);
router.delete("/:id", authenticate, requireRoles("ADMIN", "SUPER_ADMIN"), deletePromotion);
export default router;
//# sourceMappingURL=promotions.routes.js.map