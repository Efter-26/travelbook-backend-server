import http from "http";
import { Server as SocketIOServer } from "socket.io";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";

import cors from "cors";

const allowedOrigins = [
  "https://travel-book-site.vercel.app", // production
  "http://localhost:3000"               // dev frontend
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

const server = http.createServer(app);
// export const io = new SocketIOServer(server, {
//   cors: { origin: env.CLIENT_ORIGIN, credentials: true }
// });

// io.on("connection", (socket) => {
//   // Clients can join rooms like `booking_<id>`
//   socket.on("joinBooking", (bookingId: string) => socket.join(`booking_${bookingId}`));
// });

(async () => {
  await connectDB();
  server.listen(env.PORT, () => {
    console.log(`Server listening on http://localhost:${env.PORT}`);
  });
})();
