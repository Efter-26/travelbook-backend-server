import { verifyAccess } from "../utils/jwt.js";
import { StatusCodes } from "http-status-codes";
export const authenticate = (req, res, next) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Missing token" });
    }
    const token = header.split(" ")[1];
    if (!token) {
        return res
            .status(StatusCodes.UNAUTHORIZED)
            .json({ message: "Missing token" });
    }
    try {
        const payload = verifyAccess(token);
        //console.log("Authenticated user:", payload.sub);
        req.user = { sub: payload.sub, role: payload.role, id: payload.sub };
        return next();
    }
    catch {
        return res.status(StatusCodes.UNAUTHORIZED).json({ message: "Invalid token" });
    }
};
//# sourceMappingURL=auth.js.map