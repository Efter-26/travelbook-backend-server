// // routes/bookingRoutes.ts
// import express from 'express';
// import {
//   createBooking,
//   createMultipleBookings,
//   getMyBookings,
//   getBookingById,
//   cancelBooking
// } from '../controllers/bookings.controller.js';
// import { authenticate } from '../middleware/auth.js';
// import { authorize } from '../middleware/rbac.js';
export {};
// const router = express.Router();
// // Protected routes - require authentication
// router.use(authenticate);
// // Customer routes
// router.post('/create', authorize('CUSTOMER'), createBooking);
// router.post('/create-multiple', authorize('CUSTOMER'), createMultipleBookings); // Main checkout endpoint
// router.get('/my-bookings', authorize('CUSTOMER'), getMyBookings);
// router.get('/:id', authorize('CUSTOMER'), getBookingById);
// router.put('/:id/cancel', authorize('CUSTOMER'), cancelBooking);
// export default router;
//# sourceMappingURL=bookings.routes.js.map