// // controllers/bookingController.ts
// import { Response } from 'express';
// import Booking, { IBooking } from '../models/Booking.js';
// import { 
//   CreateBookingRequest, 
//   CreateMultipleBookingsRequest,
//   CartItem,
//   BookingQueryParams,
//   ApiResponse,
//   AuthenticatedRequest
// } from '../types/booking';

// // Create a single booking (from cart item)
// export const createBooking = async (
//   req: AuthenticatedRequest,
//   res: Response<ApiResponse<IBooking>>
// ): Promise<void> => {
//   try {
//     const userId = req.user!.id;
//     const bookingData: CreateBookingRequest = req.body;

//     // Validate booking data
//     const validationError = validateBookingData(bookingData);
//     if (validationError) {
//       res.status(400).json({
//         success: false,
//         message: validationError
//       });
//       return;
//     }

//     // Create booking object
//     const booking = new Booking({
//       ...bookingData,
//       user: userId,
//       cartItemId: bookingData.bookingNumber, // Use booking number as cart item ID
//       quantity: 1, // Default quantity
//       startDate: new Date(bookingData.startDate),
//       endDate: new Date(bookingData.endDate),
//       checkIn: bookingData.checkIn ? new Date(bookingData.checkIn) : undefined,
//       checkOut: bookingData.checkOut ? new Date(bookingData.checkOut) : undefined,
//       guestInfo: bookingData.guestInfo,
//       paymentInfo: bookingData.paymentInfo
//     });

//     // Save booking
//     await booking.save();

//     // Populate user details
//     await booking.populate('user', 'name email');

//     res.status(201).json({
//       success: true,
//       message: 'Booking created successfully',
//       data: booking
//     });

//   } catch (error) {
//     console.error('Error creating booking:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to create booking',
//       error: error instanceof Error ? error.message : 'Unknown error'
//     });
//   }
// };

// // Create multiple bookings from cart items (main checkout endpoint)
// export const createMultipleBookings = async (
//   req: AuthenticatedRequest,
//   res: Response<ApiResponse<IBooking[]>>
// ): Promise<void> => {
//   try {
//     const userId = req.user!.id;
//     const { cartItems, guestInfo, paymentInfo, bookingNotes }: CreateMultipleBookingsRequest = req.body;

//     // Validate request
//     if (!cartItems || cartItems.length === 0) {
//       res.status(400).json({
//         success: false,
//         message: 'Cart items are required'
//       });
//       return;
//     }

//     // Validate guest and payment info
//     const guestValidationError = validateGuestInfo(guestInfo);
//     if (guestValidationError) {
//       res.status(400).json({
//         success: false,
//         message: guestValidationError
//       });
//       return;
//     }

//     const paymentValidationError = validatePaymentInfo(paymentInfo);
//     if (paymentValidationError) {
//       res.status(400).json({
//         success: false,
//         message: paymentValidationError
//       });
//       return;
//     }

//     // Create bookings for each cart item
//     const bookingPromises = cartItems.map(async (item: CartItem) => {
//       const bookingNumber = `BK-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      
//       const bookingData = {
//         bookingNumber,
//         title: item.title,
//         image: item.image,
//         location: item.location || '',
//         type: item.type,
//         status: 'pending' as const,
//         paymentStatus: 'pending' as const,
//         startDate: item.checkIn || item.startDate || new Date().toISOString(),
//         endDate: item.checkOut || item.endDate || new Date().toISOString(),
//         guests: item.guests || item.passengers || 1,
//         totalPrice: item.price * item.quantity,
//         currency: item.currency,
//         paymentMethod: 'credit_card',
//         notes: bookingNotes,
//         guestInfo,
//         paymentInfo,
//         cartItemId: item.id,
//         quantity: item.quantity,
        
//         // Additional details based on type
//         ...(item.type === 'hotel' && {
//           roomType: item.roomType,
//           checkIn: item.checkIn,
//           checkOut: item.checkOut,
//         }),
//         ...(item.type === 'flight' && {
//           departure: item.departure,
//           arrival: item.arrival,
//           departureTime: item.departureTime,
//           arrivalTime: item.arrivalTime,
//           class: item.class,
//         }),
//         ...(item.type === 'package' && {
//           duration: item.duration,
//         }),
//         selectedOptions: item.selectedOptions
//       };

//       const booking = new Booking({
//         ...bookingData,
//         user: userId,
//         startDate: new Date(bookingData.startDate),
//         endDate: new Date(bookingData.endDate),
//         checkIn: bookingData.checkIn ? new Date(bookingData.checkIn) : undefined,
//         checkOut: bookingData.checkOut ? new Date(bookingData.checkOut) : undefined
//       });

//       return booking.save();
//     });

//     const bookings = await Promise.all(bookingPromises);

//     // Populate user details for all bookings
//     await Promise.all(bookings.map(booking => booking.populate('user', 'name email')));

//     res.status(201).json({
//       success: true,
//       message: `${bookings.length} bookings created successfully`,
//       data: bookings
//     });

//   } catch (error) {
//     console.error('Error creating multiple bookings:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to create bookings',
//       error: error instanceof Error ? error.message : 'Unknown error'
//     });
//   }
// };

// // Get user's bookings
// export const getMyBookings = async (
//   req: AuthenticatedRequest,
//   res: Response<ApiResponse<IBooking[]>>
// ): Promise<void> => {
//   try {
//     const userId = req.user!.id;
//     const { page = '1', limit = '10', status, type }: BookingQueryParams = req.query;

//     const query: any = { user: userId };
    
//     // Add filters
//     if (status) query.status = status;
//     if (type) query.type = type;

//     const pageNum = parseInt(page);
//     const limitNum = parseInt(limit);
//     const skip = (pageNum - 1) * limitNum;

//     const [bookings, total] = await Promise.all([
//       Booking.find(query)
//         .sort({ createdAt: -1 })
//         .skip(skip)
//         .limit(limitNum)
//         .populate('user', 'name email'),
//       Booking.countDocuments(query)
//     ]);

//     const totalPages = Math.ceil(total / limitNum);

//     res.json({
//       success: true,
//       message: 'Bookings retrieved successfully',
//       data: bookings,
//       pagination: {
//         page: pageNum,
//         limit: limitNum,
//         total,
//         pages: totalPages
//       }
//     });

//   } catch (error) {
//     console.error('Error fetching bookings:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch bookings',
//       error: error instanceof Error ? error.message : 'Unknown error'
//     });
//   }
// };

// // Get booking by ID
// export const getBookingById = async (
//   req: AuthenticatedRequest,
//   res: Response<ApiResponse<IBooking>>
// ): Promise<void> => {
//   try {
//     const { id } = req.params;
//     const userId = req.user!.id;
//     const userRole = req.user!.role;

//     const query: any = { _id: id };
    
//     // If user is not admin, they can only see their own bookings
//     if (!['ADMIN', 'SUPER_ADMIN'].includes(userRole)) {
//       query.user = userId;
//     }

//     const booking = await Booking.findOne(query)
//       .populate('user', 'name email');

//     if (!booking) {
//       res.status(404).json({
//         success: false,
//         message: 'Booking not found'
//       });
//       return;
//     }

//     res.json({
//       success: true,
//       message: 'Booking retrieved successfully',
//       data: booking
//     });

//   } catch (error) {
//     console.error('Error fetching booking:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch booking',
//       error: error instanceof Error ? error.message : 'Unknown error'
//     });
//   }
// };

// // Cancel booking
// export const cancelBooking = async (
//   req: AuthenticatedRequest,
//   res: Response<ApiResponse<IBooking>>
// ): Promise<void> => {
//   try {
//     const { id } = req.params;
//     const userId = req.user!.id;

//     const booking = await Booking.findOne({ _id: id, user: userId });

//     if (!booking) {
//       res.status(404).json({
//         success: false,
//         message: 'Booking not found'
//       });
//       return;
//     }

//     // Check if booking can be cancelled
//     if (booking.status === 'cancelled') {
//       res.status(400).json({
//         success: false,
//         message: 'Booking is already cancelled'
//       });
//       return;
//     }

//     if (booking.status === 'completed') {
//       res.status(400).json({
//         success: false,
//         message: 'Cannot cancel completed booking'
//       });
//       return;
//     }

//     // Update booking status
//     booking.status = 'cancelled';
//     booking.paymentStatus = 'refunded';
//     await booking.save();

//     res.json({
//       success: true,
//       message: 'Booking cancelled successfully',
//       data: booking
//     });

//   } catch (error) {
//     console.error('Error cancelling booking:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to cancel booking',
//       error: error instanceof Error ? error.message : 'Unknown error'
//     });
//   }
// };

// // Validation functions
// const validateBookingData = (bookingData: CreateBookingRequest): string | null => {
//   const requiredFields = [
//     'bookingNumber', 'title', 'image', 'location', 'type', 'status', 'paymentStatus',
//     'startDate', 'endDate', 'guests', 'totalPrice', 'currency', 'paymentMethod',
//     'guestInfo', 'paymentInfo'
//   ];

//   for (const field of requiredFields) {
//     if (!bookingData[field as keyof CreateBookingRequest]) {
//       return `${field} is required`;
//     }
//   }

//   // Validate booking type
//   const validTypes = ['hotel', 'flight', 'package'];
//   if (!validTypes.includes(bookingData.type)) {
//     return 'Invalid booking type';
//   }

//   // Validate dates
//   const startDate = new Date(bookingData.startDate);
//   const endDate = new Date(bookingData.endDate);
  
//   if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
//     return 'Invalid date format';
//   }

//   if (startDate >= endDate) {
//     return 'End date must be after start date';
//   }

//   // Validate guest info
//   const guestValidationError = validateGuestInfo(bookingData.guestInfo);
//   if (guestValidationError) {
//     return guestValidationError;
//   }

//   // Validate payment info
//   const paymentValidationError = validatePaymentInfo(bookingData.paymentInfo);
//   if (paymentValidationError) {
//     return paymentValidationError;
//   }

//   // Validate price
//   if (bookingData.totalPrice <= 0) {
//     return 'Total price must be greater than 0';
//   }

//   // Validate guests
//   if (bookingData.guests < 1) {
//     return 'Number of guests must be at least 1';
//   }

//   return null; // No validation errors
// };

// const validateGuestInfo = (guestInfo: any): string | null => {
//   const guestInfoFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'country', 'zipCode'];
//   for (const field of guestInfoFields) {
//     if (!guestInfo[field]) {
//       return `Guest ${field} is required`;
//     }
//   }
//   return null;
// };

// const validatePaymentInfo = (paymentInfo: any): string | null => {
//   const paymentInfoFields = ['cardNumber', 'cardHolder', 'expiryDate', 'cvv'];
//   for (const field of paymentInfoFields) {
//     if (!paymentInfo[field]) {
//       return `Payment ${field} is required`;
//     }
//   }
//   return null;
// };