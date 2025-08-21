// import { Request, Response } from "express";
// import Booking from "../models/Booking.js";
// import { Destination } from "../models/Destination.js";
// import { Hotel } from "../models/Hotel.js";
// import { Flight } from "../models/Flight.js";
// import Package from "../models/Package.js";
// import { User } from "../models/User.js";
// import { asyncHandler } from "../utils/asyncHandler.js";
// import { BadRequestError } from "../utils/errors.js";
export {};
// // Admin Dashboard Analytics
// export const getAdminDashboard = asyncHandler(async (req: Request, res: Response) => {
//   const { period = 'month' } = req.query;
//   // Calculate date range
//   const now = new Date();
//   let startDate: Date;
//   switch (period) {
//     case 'week':
//       startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
//       break;
//     case 'month':
//       startDate = new Date(now.getFullYear(), now.getMonth(), 1);
//       break;
//     case 'quarter':
//       startDate = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
//       break;
//     case 'year':
//       startDate = new Date(now.getFullYear(), 0, 1);
//       break;
//     default:
//       startDate = new Date(now.getFullYear(), now.getMonth(), 1);
//   }
//   // Total bookings and revenue
//   const bookings = await Booking.find({
//     createdAt: { $gte: startDate, $lte: now }
//   });
//   const totalBookings = bookings.length;
//   const totalRevenue = bookings.reduce((sum, booking) => sum + booking.totalAmount, 0);
//   const confirmedBookings = bookings.filter(b => b.status === 'CONFIRMED').length;
//   const pendingBookings = bookings.filter(b => b.status === 'PENDING').length;
//   // Revenue breakdown by type
//   const revenueByType = await Booking.aggregate([
//     { $match: { createdAt: { $gte: startDate, $lte: now } } },
//     {
//       $group: {
//         _id: '$type',
//         total: { $sum: '$totalAmount' },
//         count: { $sum: 1 }
//       }
//     }
//   ]);
//   // Popular destinations
//   const popularDestinations = await Booking.aggregate([
//     { $match: { createdAt: { $gte: startDate, $lte: now } } },
//     {
//       $lookup: {
//         from: 'destinations',
//         localField: 'hotel.hotelId',
//         foreignField: '_id',
//         as: 'destination'
//       }
//     },
//     { $unwind: '$destination' },
//     {
//       $group: {
//         _id: '$destination._id',
//         name: { $first: '$destination.name' },
//         bookings: { $sum: 1 },
//         revenue: { $sum: '$totalAmount' }
//       }
//     },
//     { $sort: { bookings: -1 } },
//     { $limit: 10 }
//   ]);
//   // Monthly trends
//   const monthlyTrends = await Booking.aggregate([
//     { $match: { createdAt: { $gte: startDate, $lte: now } } },
//     {
//       $group: {
//         _id: {
//           year: { $year: '$createdAt' },
//           month: { $month: '$createdAt' }
//         },
//         bookings: { $sum: 1 },
//         revenue: { $sum: '$totalAmount' }
//       }
//     },
//     { $sort: { '_id.year': 1, '_id.month': 1 } }
//   ]);
//   // User statistics
//   const totalUsers = await User.countDocuments();
//   const newUsers = await User.countDocuments({ createdAt: { $gte: startDate, $lte: now } });
//   // Inventory warnings
//   const lowInventoryItems = await Promise.all([
//     // Hotels with low availability
//     Hotel.find({ 'roomTypes.availability': { $lt: 5 } }).limit(10),
//     // Flights with low seats
//     Flight.find({ 'availableSeats.economy': { $lt: 10 } }).limit(10),
//     // Packages (no capacity tracking in new model)
//     Package.find({ isActive: true }).limit(10)
//   ]);
//   res.status(200).json({
//     success: true,
//     data: {
//       overview: {
//         totalBookings,
//         totalRevenue,
//         confirmedBookings,
//         pendingBookings,
//         totalUsers,
//         newUsers
//       },
//       revenueByType,
//       popularDestinations,
//       monthlyTrends,
//       lowInventoryItems: {
//         hotels: lowInventoryItems[0],
//         flights: lowInventoryItems[1],
//         packages: lowInventoryItems[2]
//       }
//     }
//   });
// });
// // Partner Dashboard Analytics
// export const getPartnerDashboard = asyncHandler(async (req: Request, res: Response) => {
//   const partnerId = req.user?.id;
//   const { period = 'month' } = req.query;
//   // Calculate date range
//   const now = new Date();
//   let startDate: Date;
//   switch (period) {
//     case 'week':
//       startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
//       break;
//     case 'month':
//       startDate = new Date(now.getFullYear(), now.getMonth(), 1);
//       break;
//     case 'quarter':
//       startDate = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
//       break;
//     case 'year':
//       startDate = new Date(now.getFullYear(), 0, 1);
//       break;
//     default:
//       startDate = new Date(now.getFullYear(), now.getMonth(), 1);
//   }
//   // Partner's bookings and revenue
//   const bookings = await Booking.find({
//     partner: partnerId,
//     createdAt: { $gte: startDate, $lte: now }
//   });
//   const totalBookings = bookings.length;
//   const totalRevenue = bookings.reduce((sum, booking) => sum + booking.totalAmount, 0);
//   const confirmedBookings = bookings.filter(b => b.status === 'CONFIRMED').length;
//   const pendingBookings = bookings.filter(b => b.status === 'PENDING').length;
//   // Revenue breakdown by type
//   const revenueByType = await Booking.aggregate([
//     { 
//       $match: { 
//         partner: partnerId,
//         createdAt: { $gte: startDate, $lte: now } 
//       } 
//     },
//     {
//       $group: {
//         _id: '$type',
//         total: { $sum: '$totalAmount' },
//         count: { $sum: 1 }
//       }
//     }
//   ]);
//   // Monthly trends
//   const monthlyTrends = await Booking.aggregate([
//     { 
//       $match: { 
//         partner: partnerId,
//         createdAt: { $gte: startDate, $lte: now } 
//       } 
//     },
//     {
//       $group: {
//         _id: {
//           year: { $year: '$createdAt' },
//           month: { $month: '$createdAt' }
//         },
//         bookings: { $sum: 1 },
//         revenue: { $sum: '$totalAmount' }
//       }
//     },
//     { $sort: { '_id.year': 1, '_id.month': 1 } }
//   ]);
//   // Partner's inventory status
//   const [hotels, flights, packages] = await Promise.all([
//     Hotel.find({ partner: partnerId }),
//     Flight.find({ partner: partnerId }),
//     Package.find({ partner: partnerId })
//   ]);
//   const lowInventoryItems = {
//     hotels: hotels.filter(hotel => 
//       hotel.roomTypes.some(room => room.available < 5)
//     ).slice(0, 5),
//     flights: flights.filter(flight => 
//       flight.availableSeats.economy < 10 || 
//       flight.availableSeats.business < 5 || 
//       flight.availableSeats.first < 2
//     ).slice(0, 5),
//     packages: packages.slice(0, 5) // No capacity tracking in new model
//   };
//   // Recent bookings
//   const recentBookings = await Booking.find({ partner: partnerId })
//     .populate('customer', 'name email')
//     .sort({ createdAt: -1 })
//     .limit(10);
//   res.status(200).json({
//     success: true,
//     data: {
//       overview: {
//         totalBookings,
//         totalRevenue,
//         confirmedBookings,
//         pendingBookings
//       },
//       revenueByType,
//       monthlyTrends,
//       lowInventoryItems,
//       recentBookings
//     }
//   });
// });
// // Inventory Warnings
// export const getInventoryWarnings = asyncHandler(async (req: Request, res: Response) => {
//   const { type, threshold = 5 } = req.query;
//   const partnerId = req.user?.id;
//   let warnings: any = {};
//   if (!type || type === 'hotels') {
//     const hotelQuery = partnerId ? { partner: partnerId } : {};
//     warnings.hotels = await Hotel.find({
//       ...hotelQuery,
//       'roomTypes.availability': { $lt: Number(threshold) }
//     }).populate('destination', 'name');
//   }
//   if (!type || type === 'flights') {
//     const flightQuery = partnerId ? { partner: partnerId } : {};
//     warnings.flights = await Flight.find({
//       ...flightQuery,
//       $or: [
//         { 'availableSeats.economy': { $lt: Number(threshold) } },
//         { 'availableSeats.business': { $lt: Number(threshold) } },
//         { 'availableSeats.first': { $lt: Number(threshold) } }
//       ]
//     });
//   }
//   if (!type || type === 'packages') {
//     // No capacity tracking in new Package model
//     warnings.packages = [];
//   }
//   res.status(200).json({
//     success: true,
//     data: warnings
//   });
// });
// // Revenue Analytics
// export const getRevenueAnalytics = asyncHandler(async (req: Request, res: Response) => {
//   const { period = 'month', type, partnerId } = req.query;
//   // Calculate date range
//   const now = new Date();
//   let startDate: Date;
//   switch (period) {
//     case 'week':
//       startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
//       break;
//     case 'month':
//       startDate = new Date(now.getFullYear(), now.getMonth(), 1);
//       break;
//     case 'quarter':
//       startDate = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
//       break;
//     case 'year':
//       startDate = new Date(now.getFullYear(), 0, 1);
//       break;
//     default:
//       startDate = new Date(now.getFullYear(), now.getMonth(), 1);
//   }
//   const matchQuery: any = {
//     createdAt: { $gte: startDate, $lte: now }
//   };
//   if (type) matchQuery.type = type;
//   if (partnerId) matchQuery.partner = partnerId;
//   const revenueData = await Booking.aggregate([
//     { $match: matchQuery },
//     {
//       $group: {
//         _id: {
//           year: { $year: '$createdAt' },
//           month: { $month: '$createdAt' },
//           day: { $dayOfMonth: '$createdAt' }
//         },
//         revenue: { $sum: '$totalAmount' },
//         bookings: { $sum: 1 }
//       }
//     },
//     { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
//   ]);
//   res.status(200).json({
//     success: true,
//     data: revenueData
//   });
// });
// // Booking Analytics
// export const getBookingAnalytics = asyncHandler(async (req: Request, res: Response) => {
//   const { period = 'month', status, type, partnerId } = req.query;
//   // Calculate date range
//   const now = new Date();
//   let startDate: Date;
//   switch (period) {
//     case 'week':
//       startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
//       break;
//     case 'month':
//       startDate = new Date(now.getFullYear(), now.getMonth(), 1);
//       break;
//     case 'quarter':
//       startDate = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
//       break;
//     case 'year':
//       startDate = new Date(now.getFullYear(), 0, 1);
//       break;
//     default:
//       startDate = new Date(now.getFullYear(), now.getMonth(), 1);
//   }
//   const matchQuery: any = {
//     createdAt: { $gte: startDate, $lte: now }
//   };
//   if (status) matchQuery.status = status;
//   if (type) matchQuery.type = type;
//   if (partnerId) matchQuery.partner = partnerId;
//   const bookingData = await Booking.aggregate([
//     { $match: matchQuery },
//     {
//       $group: {
//         _id: {
//           year: { $year: '$createdAt' },
//           month: { $month: '$createdAt' },
//           day: { $dayOfMonth: '$createdAt' }
//         },
//         bookings: { $sum: 1 },
//         revenue: { $sum: '$totalAmount' }
//       }
//     },
//     { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
//   ]);
//   res.status(200).json({
//     success: true,
//     data: bookingData
//   });
// });
//# sourceMappingURL=analytics.controller.js.map