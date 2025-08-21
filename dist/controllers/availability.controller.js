import { Hotel } from "../models/Hotel.js";
import { Flight } from "../models/Flight.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
// Update hotel room availability
export const updateHotelAvailability = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { roomType, availability } = req.body;
    if (!roomType || availability === undefined) {
        throw new BadRequestError('Room type and availability are required');
    }
    const hotel = await Hotel.findById(id);
    if (!hotel) {
        throw new NotFoundError('Hotel not found');
    }
    // Check if user is the partner or admin
    if (hotel.partner.toString() !== req.user?.id &&
        req.user?.role !== 'ADMIN' &&
        req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Not authorized to update this hotel');
    }
    // Find and update the specific room type
    const roomTypeIndex = hotel.roomTypes.findIndex(rt => rt.name === roomType);
    if (roomTypeIndex === -1) {
        throw new BadRequestError('Room type not found');
    }
    const roomTypeObj = hotel.roomTypes[roomTypeIndex];
    if (!roomTypeObj) {
        throw new BadRequestError('Room type not found');
    }
    roomTypeObj.available = availability;
    await hotel.save();
    res.status(200).json({
        success: true,
        data: hotel
    });
});
// Update flight seat availability
export const updateFlightAvailability = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { seatClass, availability } = req.body;
    if (!seatClass || availability === undefined) {
        throw new BadRequestError('Seat class and availability are required');
    }
    const flight = await Flight.findById(id);
    if (!flight) {
        throw new NotFoundError('Flight not found');
    }
    // Check if user is the partner or admin
    if (flight.partner.toString() !== req.user?.id &&
        req.user?.role !== 'ADMIN' &&
        req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Not authorized to update this flight');
    }
    const seatClassKey = seatClass.toLowerCase();
    flight.availableSeats[seatClassKey] = availability;
    await flight.save();
    res.status(200).json({
        success: true,
        data: flight
    });
});
// Bulk update availability
export const bulkUpdateAvailability = asyncHandler(async (req, res) => {
    const { updates } = req.body;
    if (!Array.isArray(updates)) {
        throw new BadRequestError('Updates array is required');
    }
    const results = [];
    for (const update of updates) {
        const { type, id, data } = update;
        try {
            switch (type) {
                case 'hotel':
                    const hotel = await Hotel.findById(id);
                    if (hotel && hotel.partner.toString() === req.user?.id) {
                        if (data.roomType && data.availability !== undefined) {
                            const roomTypeIndex = hotel.roomTypes.findIndex(rt => rt.name === data.roomType);
                            if (roomTypeIndex !== -1) {
                                const roomTypeObj = hotel.roomTypes[roomTypeIndex];
                                if (roomTypeObj) {
                                    roomTypeObj.available = data.availability;
                                    await hotel.save();
                                    results.push({ type, id, success: true });
                                }
                                else {
                                    results.push({ type, id, success: false, error: 'Room type not found' });
                                }
                            }
                            else {
                                results.push({ type, id, success: false, error: 'Room type not found' });
                            }
                        }
                    }
                    break;
                case 'flight':
                    const flight = await Flight.findById(id);
                    if (flight && flight.partner.toString() === req.user?.id) {
                        if (data.seatClass && data.availability !== undefined) {
                            const seatClassKey = data.seatClass.toLowerCase();
                            flight.availableSeats[seatClassKey] = data.availability;
                            await flight.save();
                            results.push({ type, id, success: true });
                        }
                    }
                    break;
                case 'package':
                    // Package availability not supported in new model
                    results.push({ type, id, success: false, error: 'Package availability not supported' });
                    break;
                default:
                    results.push({ type, id, success: false, error: 'Invalid type' });
            }
        }
        catch (error) {
            results.push({ type, id, success: false, error: 'Update failed' });
        }
    }
    res.status(200).json({
        success: true,
        data: results
    });
});
// Get partner's availability overview
export const getPartnerAvailability = asyncHandler(async (req, res) => {
    const partnerId = req.user?.id;
    const { type } = req.query;
    let availability = {};
    if (!type || type === 'hotels') {
        const hotels = await Hotel.find({ partner: partnerId })
            .populate('destination', 'name')
            .select('name destination roomTypes isActive');
        availability.hotels = hotels.map(hotel => ({
            id: hotel._id,
            name: hotel.name,
            destination: hotel.destination?.name,
            isActive: hotel.isActive,
            roomTypes: hotel.roomTypes.map(rt => ({
                name: rt.name,
                available: rt.available,
                capacity: rt.capacity
            }))
        }));
    }
    if (!type || type === 'flights') {
        const flights = await Flight.find({ partner: partnerId })
            .select('flightNumber airline departure arrival availableSeats isActive');
        availability.flights = flights.map(flight => ({
            id: flight._id,
            flightNumber: flight.flightNumber,
            airline: flight.airline,
            departure: flight.departure,
            arrival: flight.arrival,
            isActive: flight.isActive,
            availableSeats: flight.availableSeats
        }));
    }
    if (!type || type === 'packages') {
        // Package availability not supported in new model
        availability.packages = [];
    }
    res.status(200).json({
        success: true,
        data: availability
    });
});
// Set availability alerts
export const setAvailabilityAlerts = asyncHandler(async (req, res) => {
    const { type, threshold, enabled } = req.body;
    if (!type || threshold === undefined || enabled === undefined) {
        throw new BadRequestError('Type, threshold, and enabled status are required');
    }
    // This would typically be stored in a user preferences or settings model
    // For now, we'll return a success response
    res.status(200).json({
        success: true,
        message: 'Availability alerts updated successfully',
        data: {
            type,
            threshold,
            enabled
        }
    });
});
// Get availability alerts
export const getAvailabilityAlerts = asyncHandler(async (req, res) => {
    // This would typically fetch from a user preferences or settings model
    // For now, we'll return default alerts
    res.status(200).json({
        success: true,
        data: {
            hotels: { threshold: 5, enabled: true },
            flights: { threshold: 10, enabled: true },
            packages: { threshold: 5, enabled: true }
        }
    });
});
//# sourceMappingURL=availability.controller.js.map