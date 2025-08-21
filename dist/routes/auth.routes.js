import { Router } from "express";
import { login, logout, refresh, register, verifyEmail, forgotPassword, resetPassword } from "../controllers/auth.controller.js";
const router = Router();
router.post("/register", register);
router.post("/login", login);
router.post("/refresh-token", refresh);
router.post("/logout", logout);
router.post("/verify-email", verifyEmail);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
export default router;
//# sourceMappingURL=auth.routes.js.map