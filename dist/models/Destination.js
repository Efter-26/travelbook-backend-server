import mongoose, { Schema } from "mongoose";
const destinationSchema = new Schema({
    name: { type: String, required: true, index: true },
    description: { type: String, required: true },
    country: { type: String, required: true, index: true },
    city: { type: String, required: true, index: true },
    images: [{ type: String }],
    thumbnail: { type: String, required: true },
    coordinates: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true }
    },
    climate: { type: String },
    bestTimeToVisit: { type: String },
    currency: { type: String },
    localLanguage: { type: String },
    timezone: { type: String },
    attractions: [{
            name: { type: String, required: true },
            description: { type: String },
            images: [{ type: String }]
        }],
    tags: [{ type: String, index: true }],
    isActive: { type: Boolean, default: true },
    seoTitle: { type: String },
    seoDescription: { type: String },
    seoKeywords: [{ type: String }]
}, { timestamps: true });
// Create compound index for search
destinationSchema.index({ name: 'text', description: 'text', country: 'text', city: 'text' });
export const Destination = mongoose.model("Destination", destinationSchema);
//# sourceMappingURL=Destination.js.map