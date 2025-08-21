import { StatusCodes } from "http-status-codes";
export const requireRoles = (...roles) => (req, res, next) => {
    const role = req.user?.role;
    if (!role || !roles.includes(role)) {
        return res.status(StatusCodes.FORBIDDEN).json({ message: "Forbidden" });
    }
    next();
};
export const authorize = (...roles) => (req, res, next) => {
    const role = req.user?.role;
    if (!role || !roles.includes(role)) {
        return res.status(StatusCodes.FORBIDDEN).json({ message: "Forbidden" });
    }
    next();
};
//# sourceMappingURL=rbac.js.map