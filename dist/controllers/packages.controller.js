import Package from "../models/Package.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
// Get all packages with pagination and filters (public - all users can view)
export const getPackages = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const query = { isActive: true };
    // Filter by destination
    if (req.query.destination) {
        query['destination.name'] = { $regex: req.query.destination, $options: 'i' };
    }
    // Filter by duration
    if (req.query.minDays) {
        query['duration.days'] = { $gte: parseInt(req.query.minDays) };
    }
    if (req.query.maxDays) {
        query['duration.days'] = { ...query['duration.days'], $lte: parseInt(req.query.maxDays) };
    }
    // Filter by price range
    if (req.query.minPrice) {
        query['price.perPerson.economy'] = { $gte: parseInt(req.query.minPrice) };
    }
    if (req.query.maxPrice) {
        query['price.perPerson.economy'] = { ...query['price.perPerson.economy'], $lte: parseInt(req.query.maxPrice) };
    }
    // Search by title or description
    if (req.query.search) {
        query.$or = [
            { title: { $regex: req.query.search, $options: 'i' } },
            { description: { $regex: req.query.search, $options: 'i' } }
        ];
    }
    const packages = await Package.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
    const total = await Package.countDocuments(query);
    res.status(200).json({
        success: true,
        data: packages,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        }
    });
});
// Get single package by ID (public - all users can view)
export const getPackage = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const packageData = await Package.findOne({ id, isActive: true });
    if (!packageData) {
        throw new NotFoundError('Package not found');
    }
    res.status(200).json({
        success: true,
        data: packageData
    });
});
// Get packages by destination (public - all users can view)
export const getPackagesByDestination = asyncHandler(async (req, res) => {
    const { destinationName } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const packages = await Package.find({
        'destination.name': { $regex: destinationName, $options: 'i' },
        isActive: true
    })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
    const total = await Package.countDocuments({
        'destination.name': { $regex: destinationName, $options: 'i' },
        isActive: true
    });
    res.status(200).json({
        success: true,
        data: packages,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        }
    });
});
// Create new package (PARTNER only)
export const createPackage = asyncHandler(async (req, res) => {
    // Check if user is PARTNER
    if (req.user?.role !== 'PARTNER') {
        throw new BadRequestError('Only partners can create packages');
    }
    const { title, description, destination, duration, flights, hotels, activities, tourGuide, price, loyalty, availability, partner } = req.body;
    // Validate required fields
    if (!title || !description || !destination || !duration) {
        throw new BadRequestError('Title, description, destination, and duration are required');
    }
    // Validate duration
    if (duration.days <= 0 || duration.nights < 0) {
        throw new BadRequestError('Invalid duration values');
    }
    // Validate prices
    if (!price.perPerson.economy || !price.perPerson.business || !price.perPerson.first) {
        throw new BadRequestError('All price values are required');
    }
    // Validate availability
    if (!availability.startDate || !availability.endDate || availability.slotsAvailable <= 0) {
        throw new BadRequestError('Invalid availability data');
    }
    // Set partner info from authenticated user
    const packageData = {
        ...req.body,
        partner: {
            ...partner,
            id: req.user.id,
            name: req.user.name || partner.name || 'Partner',
            email: partner.email // Use email from request body, not from user object
        }
    };
    const newPackage = await Package.create(packageData);
    res.status(201).json({
        success: true,
        data: newPackage
    });
});
// Update package (PARTNER - only their own packages, ADMIN/SUPER_ADMIN - any package)
export const updatePackage = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const packageData = await Package.findOne({ id });
    if (!packageData) {
        throw new NotFoundError('Package not found');
    }
    // Check authorization
    if (req.user?.role === 'PARTNER') {
        // Partners can only update their own packages
        if (packageData.partner.id !== req.user.id) {
            throw new BadRequestError('You can only update your own packages');
        }
    }
    else if (req.user?.role !== 'ADMIN' && req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Unauthorized to update packages');
    }
    const updatedPackage = await Package.findOneAndUpdate({ id }, req.body, { new: true, runValidators: true });
    res.status(200).json({
        success: true,
        data: updatedPackage
    });
});
// Delete package (PARTNER - only their own packages, ADMIN/SUPER_ADMIN - any package)
export const deletePackage = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const packageData = await Package.findOne({ id });
    if (!packageData) {
        throw new NotFoundError('Package not found');
    }
    // Check authorization
    if (req.user?.role === 'PARTNER') {
        // Partners can only delete their own packages
        if (packageData.partner.id !== req.user.id) {
            throw new BadRequestError('You can only delete your own packages');
        }
    }
    else if (req.user?.role !== 'ADMIN' && req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Unauthorized to delete packages');
    }
    await Package.findOneAndDelete({ id });
    res.status(200).json({
        success: true,
        message: 'Package deleted successfully'
    });
});
// Get partner's packages (PARTNER only)
export const getPartnerPackages = asyncHandler(async (req, res) => {
    // Check if user is PARTNER
    if (req.user?.role !== 'PARTNER') {
        throw new BadRequestError('Only partners can view their packages');
    }
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const packages = await Package.find({
        'partner.id': req.user.id
    })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
    const total = await Package.countDocuments({
        'partner.id': req.user.id
    });
    res.status(200).json({
        success: true,
        data: packages,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        }
    });
});
// Get popular packages (public - all users can view)
export const getPopularPackages = asyncHandler(async (req, res) => {
    const limit = parseInt(req.query.limit) || 6;
    const packages = await Package.find({ isActive: true })
        .sort({ createdAt: -1 })
        .limit(limit);
    res.status(200).json({
        success: true,
        data: packages
    });
});
// Search packages (public - all users can view)
export const searchPackages = asyncHandler(async (req, res) => {
    const { q } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    if (!q) {
        throw new BadRequestError('Search query is required');
    }
    const query = {
        isActive: true,
        $or: [
            { title: { $regex: q, $options: 'i' } },
            { description: { $regex: q, $options: 'i' } },
            { 'destination.name': { $regex: q, $options: 'i' } },
            { 'destination.country': { $regex: q, $options: 'i' } }
        ]
    };
    const packages = await Package.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
    const total = await Package.countDocuments(query);
    res.status(200).json({
        success: true,
        data: packages,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        }
    });
});
// Get all packages for admin/super admin (ADMIN/SUPER_ADMIN only)
export const getAllPackagesForAdmin = asyncHandler(async (req, res) => {
    // Check if user is ADMIN or SUPER_ADMIN
    if (req.user?.role !== 'ADMIN' && req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Only admins can view all packages');
    }
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const query = {};
    // Filter by partner
    if (req.query.partnerId) {
        query['partner.id'] = req.query.partnerId;
    }
    // Filter by status
    if (req.query.isActive !== undefined) {
        query.isActive = req.query.isActive === 'true';
    }
    const packages = await Package.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
    const total = await Package.countDocuments(query);
    res.status(200).json({
        success: true,
        data: packages,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        }
    });
});
//# sourceMappingURL=packages.controller.js.map