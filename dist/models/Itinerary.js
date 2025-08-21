import mongoose, { Schema } from "mongoose";
// Activity Schema
const activitySchema = new Schema({
    type: {
        type: String,
        enum: ['activity', 'transport', 'accommodation'],
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    startTime: {
        type: String,
        required: true
    },
    endTime: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    cost: {
        type: Number,
        default: 0
    },
    bookingReference: {
        type: String,
        default: ''
    },
    notes: {
        type: String,
        default: ''
    },
    order: {
        type: Number,
        default: 0
    }
});
// Day Schema
const daySchema = new Schema({
    dayNumber: {
        type: Number,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    activities: [activitySchema]
});
// Itinerary Schema
const itinerarySchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    destinationId: {
        type: Schema.Types.ObjectId,
        ref: 'Destination',
        required: true
    },
    startDate: {
        type: String,
        required: true
    },
    endDate: {
        type: String,
        required: true
    },
    isPublic: {
        type: Boolean,
        default: false
    },
    days: [daySchema],
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    shareId: String,
    qrCode: String,
    pdfUrl: String
}, {
    timestamps: true
});
// Create indexes
itinerarySchema.index({ createdBy: 1 });
itinerarySchema.index({ isPublic: 1 });
itinerarySchema.index({ shareId: 1 });
itinerarySchema.index({ destinationId: 1 });
export default mongoose.model("Itinerary", itinerarySchema);
//# sourceMappingURL=Itinerary.js.map