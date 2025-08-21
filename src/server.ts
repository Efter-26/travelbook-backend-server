import http from "http";
import { Server as SocketIOServer } from "socket.io";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";

const server = http.createServer(app);
export const io = new SocketIOServer(server, {
  cors: { origin: ['http://localhost:3000', 'https://travel-book-site.vercel.app'] }
});

io.on("connection", (socket) => {
  // Clients can join rooms like `booking_<id>`
  socket.on("joinBooking", (bookingId: string) => socket.join(`booking_${bookingId}`));
});

(async () => {
  await connectDB();
  server.listen(env.PORT, () => {
    console.log(`Server listening on http://localhost:${env.PORT}`);
  });
})();
