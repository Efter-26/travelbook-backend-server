import http from "http";
import { Server as SocketIOServer } from "socket.io";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";
const server = http.createServer(app);
export const io = new SocketIOServer(server, {
    cors: { origin: env.CLIENT_ORIGIN, credentials: true }
});
io.on("connection", (socket) => {
    // Clients can join rooms like `booking_<id>`
    socket.on("joinBooking", (bookingId) => socket.join(`booking_${bookingId}`));
});
(async () => {
    await connectDB();
    server.listen(env.PORT, () => {
        console.log(`Server listening on http://localhost:${env.PORT}`);
    });
})();
//# sourceMappingURL=server.js.map