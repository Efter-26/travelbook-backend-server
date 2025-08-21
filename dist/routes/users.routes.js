import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { requireRoles } from "../middleware/rbac.js";
import { me, updateMe, getUser, listUsers, updateUserRole, deleteUser } from "../controllers/users.controller.js";
const router = Router();
router.get("/profile", authenticate, me);
router.patch("/profile", authenticate, updateMe);
// Admin/Super admin endpoints
router.get("/", authenticate, requireRoles("ADMIN", "SUPER_ADMIN"), listUsers);
router.get("/:id", authenticate, requireRoles("ADMIN", "SUPER_ADMIN"), getUser);
router.patch("/:id/role", authenticate, requireRoles("SUPER_ADMIN"), updateUserRole);
router.delete("/:id", authenticate, requireRoles("SUPER_ADMIN"), deleteUser);
export default router;
//# sourceMappingURL=users.routes.js.map