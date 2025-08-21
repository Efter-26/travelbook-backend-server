import Itinerary from "../models/Itinerary.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
import { v4 as uuidv4 } from "uuid";
// Create new itinerary
export const createItinerary = asyncHandler(async (req, res) => {
    const { title, description, destinationId, startDate, endDate, isPublic = false, days = [] } = req.body;
    // Validate required fields
    if (!title || !description || !destinationId || !startDate || !endDate) {
        throw new BadRequestError('Title, description, destinationId, startDate, and endDate are required');
    }
    const itinerary = await Itinerary.create({
        title,
        description,
        destinationId,
        startDate,
        endDate,
        isPublic,
        days,
        createdBy: req.user.id
    });
    res.status(201).json({
        success: true,
        data: itinerary
    });
});
// Get user's itineraries
export const getMyItineraries = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const itineraries = await Itinerary.find({ createdBy: req.user.id })
        .populate('destinationId', 'name country city thumbnail')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
    const total = await Itinerary.countDocuments({ createdBy: req.user.id });
    res.status(200).json({
        success: true,
        data: itineraries,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit)
        }
    });
});
// Get single itinerary
export const getItinerary = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const itinerary = await Itinerary.findById(id)
        .populate('destinationId', 'name country city thumbnail')
        .populate('createdBy', 'name email');
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    // Check if user can access this itinerary
    if (itinerary.createdBy.toString() !== req.user.id && !itinerary.isPublic) {
        throw new BadRequestError('Access denied');
    }
    res.status(200).json({
        success: true,
        data: itinerary
    });
});
// Update itinerary
export const updateItinerary = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const itinerary = await Itinerary.findById(id);
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    // Check if user owns this itinerary
    if (itinerary.createdBy.toString() !== req.user.id) {
        throw new BadRequestError('You can only update your own itineraries');
    }
    const updatedItinerary = await Itinerary.findByIdAndUpdate(id, req.body, { new: true, runValidators: true }).populate('destinationId', 'name country city thumbnail');
    res.status(200).json({
        success: true,
        data: updatedItinerary
    });
});
// Delete itinerary
export const deleteItinerary = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const itinerary = await Itinerary.findById(id);
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    // Check if user owns this itinerary
    if (itinerary.createdBy.toString() !== req.user.id) {
        throw new BadRequestError('You can only delete your own itineraries');
    }
    await Itinerary.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: 'Itinerary deleted successfully'
    });
});
// Add day to itinerary
export const addDay = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { dayNumber, title, date } = req.body;
    if (!dayNumber || !title || !date) {
        throw new BadRequestError('Day number, title, and date are required');
    }
    const itinerary = await Itinerary.findById(id);
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    if (itinerary.createdBy.toString() !== req.user.id) {
        throw new BadRequestError('You can only modify your own itineraries');
    }
    // Check if day number already exists
    const dayExists = itinerary.days.find(day => day.dayNumber === dayNumber);
    if (dayExists) {
        throw new BadRequestError('Day number already exists');
    }
    itinerary.days.push({
        dayNumber,
        title,
        date,
        activities: []
    });
    await itinerary.save();
    res.status(200).json({
        success: true,
        data: itinerary
    });
});
// Add activity to day
export const addActivity = asyncHandler(async (req, res) => {
    const { id, dayNumber } = req.params;
    const activityData = req.body;
    const requiredFields = ['type', 'title', 'description', 'startTime', 'endTime', 'location'];
    for (const field of requiredFields) {
        if (!activityData[field]) {
            throw new BadRequestError(`${field} is required`);
        }
    }
    const itinerary = await Itinerary.findById(id);
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    if (itinerary.createdBy.toString() !== req.user.id) {
        throw new BadRequestError('You can only modify your own itineraries');
    }
    const day = itinerary.days.find(d => d.dayNumber === parseInt(dayNumber));
    if (!day) {
        throw new NotFoundError('Day not found');
    }
    // Set order for new activity
    const maxOrder = day.activities.length > 0
        ? Math.max(...day.activities.map(a => a.order))
        : -1;
    day.activities.push({
        ...activityData,
        order: maxOrder + 1
    });
    await itinerary.save();
    res.status(200).json({
        success: true,
        data: itinerary
    });
});
// Update activity
export const updateActivity = asyncHandler(async (req, res) => {
    const { id, dayNumber, activityId } = req.params;
    const updateData = req.body;
    const itinerary = await Itinerary.findById(id);
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    if (itinerary.createdBy.toString() !== req.user.id) {
        throw new BadRequestError('You can only modify your own itineraries');
    }
    const day = itinerary.days.find(d => d.dayNumber === parseInt(dayNumber));
    if (!day) {
        throw new NotFoundError('Day not found');
    }
    const activity = day.activities.find((a) => a._id?.toString() === activityId);
    if (!activity) {
        throw new NotFoundError('Activity not found');
    }
    Object.assign(activity, updateData);
    await itinerary.save();
    res.status(200).json({
        success: true,
        data: itinerary
    });
});
// Delete activity
export const deleteActivity = asyncHandler(async (req, res) => {
    const { id, dayNumber, activityId } = req.params;
    const itinerary = await Itinerary.findById(id);
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    if (itinerary.createdBy.toString() !== req.user.id) {
        throw new BadRequestError('You can only modify your own itineraries');
    }
    const day = itinerary.days.find(d => d.dayNumber === parseInt(dayNumber));
    if (!day) {
        throw new NotFoundError('Day not found');
    }
    day.activities = day.activities.filter((activity) => activity._id?.toString() !== activityId);
    await itinerary.save();
    res.status(200).json({
        success: true,
        data: itinerary
    });
});
// Reorder activities
export const reorderActivities = asyncHandler(async (req, res) => {
    const { id, dayNumber } = req.params;
    const { activityIds } = req.body; // Array of activity IDs in new order
    if (!activityIds || !Array.isArray(activityIds)) {
        throw new BadRequestError('Activity IDs array is required');
    }
    const itinerary = await Itinerary.findById(id);
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    if (itinerary.createdBy.toString() !== req.user.id) {
        throw new BadRequestError('You can only modify your own itineraries');
    }
    const day = itinerary.days.find(d => d.dayNumber === parseInt(dayNumber));
    if (!day) {
        throw new NotFoundError('Day not found');
    }
    // Reorder activities based on provided order
    const reorderedActivities = [];
    for (let i = 0; i < activityIds.length; i++) {
        const activity = day.activities.find((a) => a._id?.toString() === activityIds[i]);
        if (activity) {
            activity.order = i;
            reorderedActivities.push(activity);
        }
    }
    day.activities = reorderedActivities;
    await itinerary.save();
    res.status(200).json({
        success: true,
        data: itinerary
    });
});
// Share itinerary
export const shareItinerary = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const itinerary = await Itinerary.findById(id);
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    if (itinerary.createdBy.toString() !== req.user.id) {
        throw new BadRequestError('You can only share your own itineraries');
    }
    // Generate share ID if not exists
    if (!itinerary.shareId) {
        itinerary.shareId = uuidv4();
        await itinerary.save();
    }
    res.status(200).json({
        success: true,
        data: {
            shareId: itinerary.shareId,
            shareUrl: `${req.protocol}://${req.get('host')}/api/itineraries/public/${itinerary.shareId}`
        }
    });
});
// Get public itinerary by share ID
export const getPublicItinerary = asyncHandler(async (req, res) => {
    const { shareId } = req.params;
    const itinerary = await Itinerary.findOne({ shareId })
        .populate('destinationId', 'name country city thumbnail')
        .populate('createdBy', 'name');
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    res.status(200).json({
        success: true,
        data: itinerary
    });
});
// Generate QR code for itinerary
export const generateQRCode = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const itinerary = await Itinerary.findById(id);
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    if (itinerary.createdBy.toString() !== req.user.id) {
        throw new BadRequestError('You can only generate QR codes for your own itineraries');
    }
    // Generate share ID if not exists
    if (!itinerary.shareId) {
        itinerary.shareId = uuidv4();
    }
    // Generate QR code URL
    const qrCodeUrl = `${req.protocol}://${req.get('host')}/api/itineraries/public/${itinerary.shareId}`;
    itinerary.qrCode = qrCodeUrl;
    await itinerary.save();
    res.status(200).json({
        success: true,
        data: {
            qrCode: qrCodeUrl,
            shareId: itinerary.shareId
        }
    });
});
// Export itinerary as PDF (placeholder)
export const exportPDF = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const itinerary = await Itinerary.findById(id)
        .populate('destinationId', 'name country city thumbnail')
        .populate('createdBy', 'name');
    if (!itinerary) {
        throw new NotFoundError('Itinerary not found');
    }
    if (itinerary.createdBy.toString() !== req.user.id) {
        throw new BadRequestError('You can only export your own itineraries');
    }
    // Placeholder for PDF generation
    const pdfUrl = `${req.protocol}://${req.get('host')}/api/itineraries/${id}/pdf`;
    itinerary.pdfUrl = pdfUrl;
    await itinerary.save();
    res.status(200).json({
        success: true,
        data: {
            pdfUrl,
            message: 'PDF generation initiated. Download will be available shortly.'
        }
    });
});
//# sourceMappingURL=itineraries.controller.js.map