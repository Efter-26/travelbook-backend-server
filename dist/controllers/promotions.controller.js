import { Promotion } from "../models/Promotion.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
// Get all promotions with pagination
export const getPromotions = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const query = {};
    // Filter by status
    if (req.query.status) {
        query.status = req.query.status;
    }
    // Filter by active status
    if (req.query.isActive !== undefined) {
        query.isActive = req.query.isActive === 'true';
    }
    const promotions = await Promotion.find(query)
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
    const total = await Promotion.countDocuments(query);
    res.status(200).json({
        success: true,
        data: promotions,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        }
    });
});
// Get single promotion by ID
export const getPromotion = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const promotion = await Promotion.findById(id)
        .populate('createdBy', 'name email');
    if (!promotion) {
        throw new NotFoundError('Promotion not found');
    }
    res.status(200).json({
        success: true,
        data: promotion
    });
});
// Create new promotion (ADMIN/SUPER_ADMIN only)
export const createPromotion = asyncHandler(async (req, res) => {
    const { code, name, description, type, value, minimumAmount, startDate, endDate, usageLimit } = req.body;
    // Validate dates
    if (new Date(startDate) <= new Date()) {
        throw new BadRequestError('Start date must be in the future');
    }
    if (new Date(endDate) <= new Date(startDate)) {
        throw new BadRequestError('End date must be after start date');
    }
    // Validate value based on type
    if (type === 'PERCENTAGE' && (value <= 0 || value > 100)) {
        throw new BadRequestError('Percentage value must be between 1 and 100');
    }
    if (type === 'FIXED_AMOUNT' && value <= 0) {
        throw new BadRequestError('Fixed amount must be greater than 0');
    }
    const promotion = await Promotion.create({
        ...req.body,
        createdBy: req.user?.id
    });
    res.status(201).json({
        success: true,
        data: promotion
    });
});
// Update promotion (ADMIN/SUPER_ADMIN only)
export const updatePromotion = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const promotion = await Promotion.findById(id);
    if (!promotion) {
        throw new NotFoundError('Promotion not found');
    }
    // Check if user is authorized to update this promotion
    if (promotion.createdBy.toString() !== req.user?.id &&
        req.user?.role !== 'ADMIN' &&
        req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Not authorized to update this promotion');
    }
    const updatedPromotion = await Promotion.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    res.status(200).json({
        success: true,
        data: updatedPromotion
    });
});
// Delete promotion (ADMIN/SUPER_ADMIN only)
export const deletePromotion = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const promotion = await Promotion.findById(id);
    if (!promotion) {
        throw new NotFoundError('Promotion not found');
    }
    // Check if user is authorized to delete this promotion
    if (promotion.createdBy.toString() !== req.user?.id &&
        req.user?.role !== 'ADMIN' &&
        req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Not authorized to delete this promotion');
    }
    await Promotion.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: 'Promotion deleted successfully'
    });
});
//# sourceMappingURL=promotions.controller.js.map