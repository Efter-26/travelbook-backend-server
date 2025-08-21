import { StatusCodes } from "http-status-codes";
export const notFound = (_req, res) => res.status(StatusCodes.NOT_FOUND).json({ message: "Route not found" });
export const errorHandler = (err, _req, res, _next) => {
    const status = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
    const message = err.message || "Internal Server Error";
    if (process.env.NODE_ENV !== "test")
        console.error(err);
    res.status(status).json({ message });
};
//# sourceMappingURL=errorHandler.js.map