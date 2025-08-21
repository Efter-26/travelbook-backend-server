import { Flight } from "../models/Flight.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
// Get all flights with pagination and filters
export const getFlights = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10, from, to, date, airline, minPrice, maxPrice, stops, isActive = true } = req.query;
    const query = { isActive: isActive === 'true' };
    // Filter by departure city
    if (from) {
        query['departure.city'] = { $regex: from, $options: 'i' };
    }
    // Filter by arrival city
    if (to) {
        query['arrival.city'] = { $regex: to, $options: 'i' };
    }
    // Filter by date
    if (date) {
        const searchDate = new Date(date);
        const startOfDay = new Date(searchDate.setHours(0, 0, 0, 0));
        const endOfDay = new Date(searchDate.setHours(23, 59, 59, 999));
        query['departure.time'] = { $gte: startOfDay, $lte: endOfDay };
    }
    // Filter by airline
    if (airline) {
        query.airline = { $regex: airline, $options: 'i' };
    }
    // Filter by price range
    if (minPrice || maxPrice) {
        query['price.economy'] = {};
        if (minPrice)
            query['price.economy'].$gte = Number(minPrice);
        if (maxPrice)
            query['price.economy'].$lte = Number(maxPrice);
    }
    // Filter by stops
    if (stops !== undefined) {
        query.stops = Number(stops);
    }
    const skip = (Number(page) - 1) * Number(limit);
    const flights = await Flight.find(query)
        .populate('partner', 'name email')
        .sort({ 'departure.time': 1 })
        .skip(skip)
        .limit(Number(limit));
    const total = await Flight.countDocuments(query);
    res.status(200).json({
        success: true,
        data: flights,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
// Get single flight by ID
export const getFlight = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const flight = await Flight.findById(id)
        .populate('partner', 'name email phone');
    if (!flight) {
        throw new NotFoundError('Flight not found');
    }
    res.status(200).json({
        success: true,
        data: flight
    });
});
// Create new flight (Partner only)
export const createFlight = asyncHandler(async (req, res) => {
    // Add the partner ID from the authenticated user
    req.body.partner = req.user?.id;
    const flight = await Flight.create(req.body);
    res.status(201).json({
        success: true,
        data: flight
    });
});
// Update flight (Partner only)
export const updateFlight = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const flight = await Flight.findById(id);
    if (!flight) {
        throw new NotFoundError('Flight not found');
    }
    // Check if user is the partner or admin
    if (flight.partner.toString() !== req.user?.id && req.user?.role !== 'ADMIN' && req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Not authorized to update this flight');
    }
    const updatedFlight = await Flight.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    res.status(200).json({
        success: true,
        data: updatedFlight
    });
});
// Delete flight (Partner only)
export const deleteFlight = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const flight = await Flight.findById(id);
    if (!flight) {
        throw new NotFoundError('Flight not found');
    }
    // Check if user is the partner or admin
    if (flight.partner.toString() !== req.user?.id && req.user?.role !== 'ADMIN' && req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Not authorized to delete this flight');
    }
    await Flight.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: 'Flight deleted successfully'
    });
});
// Search flights
export const searchFlights = asyncHandler(async (req, res) => {
    const { from, to, date, passengers = 1, seatClass = 'ECONOMY', limit = 10 } = req.query;
    if (!from || !to || !date) {
        throw new BadRequestError('From, to, and date are required');
    }
    const searchDate = new Date(date);
    const startOfDay = new Date(searchDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(searchDate.setHours(23, 59, 59, 999));
    const query = {
        'departure.city': { $regex: from, $options: 'i' },
        'arrival.city': { $regex: to, $options: 'i' },
        'departure.time': { $gte: startOfDay, $lte: endOfDay },
        isActive: true
    };
    const flights = await Flight.find(query)
        .populate('partner', 'name email')
        .sort({ 'departure.time': 1 })
        .limit(Number(limit));
    // Filter by available seats
    const availableFlights = flights.filter(flight => {
        const seatClassStr = Array.isArray(seatClass) ? seatClass[0] : seatClass;
        const seatKey = seatClassStr.toLowerCase();
        return flight.availableSeats[seatKey] >= Number(passengers);
    });
    res.status(200).json({
        success: true,
        data: availableFlights
    });
});
// Get partner's flights
export const getPartnerFlights = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const partnerId = req.user?.id;
    const skip = (Number(page) - 1) * Number(limit);
    const flights = await Flight.find({ partner: partnerId })
        .sort({ 'departure.time': 1 })
        .skip(skip)
        .limit(Number(limit));
    const total = await Flight.countDocuments({ partner: partnerId });
    res.status(200).json({
        success: true,
        data: flights,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
// Get airlines
export const getAirlines = asyncHandler(async (req, res) => {
    const airlines = await Flight.distinct('airline', { isActive: true });
    res.status(200).json({
        success: true,
        data: airlines
    });
});
//# sourceMappingURL=flights.controller.js.map