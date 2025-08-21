import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import YAML from "yamljs";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env.js";
import rateLimiter from "./middleware/rateLimit.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/users.routes.js";
import destinationRoutes from "./routes/destinations.routes.js";
import hotelRoutes from "./routes/hotels.routes.js";
import flightRoutes from "./routes/flights.routes.js";
//import bookingRoutes from "./routes/bookings.routes.js";
import packageRoutes from "./routes/packages.routes.js";
import blogRoutes from "./routes/blog.routes.js";
//import analyticsRoutes from "./routes/analytics.routes.js";
import availabilityRoutes from "./routes/availability.routes.js";
import promotionRoutes from "./routes/promotions.routes.js";
import itineraryRoutes from "./routes/itineraries.routes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";
const app = express();
app.use(helmet());
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(rateLimiter);
// Swagger UI
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const openapiPath = path.join(__dirname, "docs", "openapi.yaml");
const openapiDoc = YAML.load(openapiPath);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapiDoc, { explorer: true }));
// Routes
app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/destinations", destinationRoutes);
app.use("/hotels", hotelRoutes);
app.use("/flights", flightRoutes);
//app.use("/bookings", bookingRoutes);
app.use("/packages", packageRoutes);
app.use("/blog", blogRoutes);
//app.use("/analytics", analyticsRoutes);
app.use("/availability", availabilityRoutes);
app.use("/promotions", promotionRoutes);
app.use("/itineraries", itineraryRoutes);
// endpoints
app.get("/endpoints", (_req, res) => res.json({ ok: true }));
// Errors
app.use(notFound);
app.use(errorHandler);
export default app;
//# sourceMappingURL=app.js.map