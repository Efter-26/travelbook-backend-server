import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { authorize } from "../middleware/rbac.js";
import { getPackages, getPackage, getPackagesByDestination, getPopularPackages, searchPackages, createPackage, updatePackage, deletePackage, getPartnerPackages, getAllPackagesForAdmin } from "../controllers/packages.controller.js";
const router = Router();
// Public routes - All users can view packages
router.get("/", getPackages);
router.get("/popular", getPopularPackages);
router.get("/search", searchPackages);
router.get("/destination/:destinationName", getPackagesByDestination);
router.get("/:id", getPackage);
// Partner routes - Partners can manage their own packages
router.post("/", authenticate, authorize('PARTNER'), createPackage);
router.get("/partner/my-packages", authenticate, authorize('PARTNER'), getPartnerPackages);
router.put("/:id", authenticate, authorize('PARTNER', 'ADMIN', 'SUPER_ADMIN'), updatePackage);
router.delete("/:id", authenticate, authorize('PARTNER', 'ADMIN', 'SUPER_ADMIN'), deletePackage);
// Admin routes - Admins can view all packages
router.get("/admin/all", authenticate, authorize('ADMIN', 'SUPER_ADMIN'), getAllPackagesForAdmin);
export default router;
//# sourceMappingURL=packages.routes.js.map