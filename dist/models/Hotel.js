import mongoose, { Schema } from "mongoose";
const hotelSchema = new Schema({
    name: { type: String, required: true, index: true },
    description: { type: String, required: true },
    destination: { type: Schema.Types.ObjectId, ref: 'Destination', required: true },
    address: { type: String, required: true },
    coordinates: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true }
    },
    images: [{ type: String }],
    thumbnail: { type: String, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    priceRange: {
        min: { type: Number, required: true },
        max: { type: Number, required: true },
        currency: { type: String, default: 'USD' }
    },
    amenities: [{ type: String }],
    roomTypes: [{
            name: { type: String, required: true },
            description: { type: String },
            price: { type: Number, required: true },
            capacity: { type: Number, required: true },
            available: { type: Number, required: true }
        }],
    partner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    contactInfo: {
        phone: { type: String, required: true },
        email: { type: String, required: true },
        website: String
    },
    policies: {
        checkIn: { type: String, default: '2:00 PM' },
        checkOut: { type: String, default: '11:00 AM' },
        cancellation: { type: String, default: 'Free cancellation up to 24 hours before check-in' }
    },
    isActive: { type: Boolean, default: true },
    seoTitle: { type: String },
    seoDescription: { type: String },
    seoKeywords: [{ type: String }]
}, { timestamps: true });
// Create compound index for search
hotelSchema.index({ name: 'text', description: 'text', address: 'text' });
export const Hotel = mongoose.model("Hotel", hotelSchema);
//# sourceMappingURL=Hotel.js.map