import { Destination } from "../models/Destination.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
// Get all destinations with pagination and filters
export const getDestinations = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10, search, country, city, tags, isActive = true } = req.query;
    const query = { isActive: isActive === 'true' };
    // Search functionality
    if (search) {
        query.$text = { $search: search };
    }
    // Filter by country
    if (country) {
        query.country = { $regex: country, $options: 'i' };
    }
    // Filter by city
    if (city) {
        query.city = { $regex: city, $options: 'i' };
    }
    // Filter by tags
    if (tags) {
        const tagArray = tags.split(',');
        query.tags = { $in: tagArray };
    }
    const skip = (Number(page) - 1) * Number(limit);
    const destinations = await Destination.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit));
    const total = await Destination.countDocuments(query);
    res.status(200).json({
        success: true,
        data: destinations,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
// Get single destination by ID
export const getDestination = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const destination = await Destination.findById(id);
    if (!destination) {
        throw new NotFoundError('Destination not found');
    }
    res.status(200).json({
        success: true,
        data: destination
    });
});
// Create new destination (Admin only)
export const createDestination = asyncHandler(async (req, res) => {
    console.log('Creating destination with data:', JSON.stringify(req.body, null, 2));
    try {
        const destination = await Destination.create(req.body);
        console.log('Destination created successfully:', destination._id);
        return res.status(201).json({
            success: true,
            data: destination
        });
    }
    catch (error) {
        console.error('Error creating destination:', error);
        return res.status(400).json({
            success: false,
            message: error.message || 'Something went wrong'
        });
    }
});
// Update destination (Admin only)
export const updateDestination = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const destination = await Destination.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!destination) {
        throw new NotFoundError('Destination not found');
    }
    res.status(200).json({
        success: true,
        data: destination
    });
});
// Delete destination (Admin only)
export const deleteDestination = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const destination = await Destination.findByIdAndDelete(id);
    if (!destination) {
        throw new NotFoundError('Destination not found');
    }
    res.status(200).json({
        success: true,
        message: 'Destination deleted successfully'
    });
});
// Get popular destinations
export const getPopularDestinations = asyncHandler(async (req, res) => {
    const { limit = 6 } = req.query;
    // This would typically be based on booking data or views
    // For now, we'll return the most recently created destinations
    const destinations = await Destination.find({ isActive: true })
        .sort({ createdAt: -1 })
        .limit(Number(limit));
    res.status(200).json({
        success: true,
        data: destinations
    });
});
// Get destinations by country
export const getDestinationsByCountry = asyncHandler(async (req, res) => {
    const { country } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    const destinations = await Destination.find({
        country: { $regex: country, $options: 'i' },
        isActive: true
    })
        .sort({ name: 1 })
        .skip(skip)
        .limit(Number(limit));
    const total = await Destination.countDocuments({
        country: { $regex: country, $options: 'i' },
        isActive: true
    });
    res.status(200).json({
        success: true,
        data: destinations,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
// Search destinations
export const searchDestinations = asyncHandler(async (req, res) => {
    const { q, limit = 10 } = req.query;
    if (!q) {
        throw new BadRequestError('Search query is required');
    }
    const destinations = await Destination.find({
        $text: { $search: q },
        isActive: true
    })
        .sort({ score: { $meta: 'textScore' } })
        .limit(Number(limit));
    res.status(200).json({
        success: true,
        data: destinations
    });
});
//# sourceMappingURL=destinations.controller.js.map