import { Hotel } from "../models/Hotel.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
// Get all hotels with pagination and filters
export const getHotels = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10, search, destination, minPrice, maxPrice, rating, amenities, isActive = true } = req.query;
    const query = { isActive: isActive === 'true' };
    // Search functionality
    if (search) {
        query.$text = { $search: search };
    }
    // Filter by destination
    if (destination) {
        query.destination = destination;
    }
    // Filter by price range
    if (minPrice || maxPrice) {
        query['priceRange.min'] = {};
        if (minPrice)
            query['priceRange.min'].$gte = Number(minPrice);
        if (maxPrice)
            query['priceRange.max'].$lte = Number(maxPrice);
    }
    // Filter by rating
    if (rating) {
        query.rating = { $gte: Number(rating) };
    }
    // Filter by amenities
    if (amenities) {
        const amenityArray = amenities.split(',');
        query.amenities = { $in: amenityArray };
    }
    const skip = (Number(page) - 1) * Number(limit);
    const hotels = await Hotel.find(query)
        .populate('destination', 'name country city')
        .populate('partner', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit));
    const total = await Hotel.countDocuments(query);
    res.status(200).json({
        success: true,
        data: hotels,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
// Get single hotel by ID
export const getHotel = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const hotel = await Hotel.findById(id)
        .populate('destination', 'name country city coordinates')
        .populate('partner', 'name email phone');
    if (!hotel) {
        throw new NotFoundError('Hotel not found');
    }
    res.status(200).json({
        success: true,
        data: hotel
    });
});
// Create new hotel (Partner only)
export const createHotel = asyncHandler(async (req, res) => {
    // Add the partner ID from the authenticated user
    req.body.partner = req.user?.id;
    const hotel = await Hotel.create(req.body);
    res.status(201).json({
        success: true,
        data: hotel
    });
});
// Update hotel (Partner only)
export const updateHotel = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const hotel = await Hotel.findById(id);
    if (!hotel) {
        throw new NotFoundError('Hotel not found');
    }
    // Check if user is the partner or admin
    if (hotel.partner.toString() !== req.user?.id && req.user?.role !== 'ADMIN' && req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Not authorized to update this hotel');
    }
    const updatedHotel = await Hotel.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    res.status(200).json({
        success: true,
        data: updatedHotel
    });
});
// Delete hotel (Partner only)
export const deleteHotel = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const hotel = await Hotel.findById(id);
    if (!hotel) {
        throw new NotFoundError('Hotel not found');
    }
    // Check if user is the partner or admin
    if (hotel.partner.toString() !== req.user?.id && req.user?.role !== 'ADMIN' && req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Not authorized to delete this hotel');
    }
    await Hotel.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: 'Hotel deleted successfully'
    });
});
// Get hotels by destination
export const getHotelsByDestination = asyncHandler(async (req, res) => {
    const { destinationId } = req.params;
    const { page = 1, limit = 10, minPrice, maxPrice, rating } = req.query;
    const query = {
        destination: destinationId,
        isActive: true
    };
    // Filter by price range
    if (minPrice || maxPrice) {
        query['priceRange.min'] = {};
        if (minPrice)
            query['priceRange.min'].$gte = Number(minPrice);
        if (maxPrice)
            query['priceRange.max'].$lte = Number(maxPrice);
    }
    // Filter by rating
    if (rating) {
        query.rating = { $gte: Number(rating) };
    }
    const skip = (Number(page) - 1) * Number(limit);
    const hotels = await Hotel.find(query)
        .populate('destination', 'name country city')
        .populate('partner', 'name email')
        .sort({ rating: -1, 'priceRange.min': 1 })
        .skip(skip)
        .limit(Number(limit));
    const total = await Hotel.countDocuments(query);
    res.status(200).json({
        success: true,
        data: hotels,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
// Search hotels
export const searchHotels = asyncHandler(async (req, res) => {
    const { q, limit = 10 } = req.query;
    if (!q) {
        throw new BadRequestError('Search query is required');
    }
    const hotels = await Hotel.find({
        $text: { $search: q },
        isActive: true
    })
        .populate('destination', 'name country city')
        .populate('partner', 'name email')
        .sort({ score: { $meta: 'textScore' } })
        .limit(Number(limit));
    res.status(200).json({
        success: true,
        data: hotels
    });
});
// Get partner's hotels
export const getPartnerHotels = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const partnerId = req.user?.id;
    const skip = (Number(page) - 1) * Number(limit);
    const hotels = await Hotel.find({ partner: partnerId })
        .populate('destination', 'name country city')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit));
    const total = await Hotel.countDocuments({ partner: partnerId });
    res.status(200).json({
        success: true,
        data: hotels,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
//# sourceMappingURL=hotels.controller.js.map