import mongoose, { Schema } from "mongoose";
const reviewSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    booking: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, required: true },
    content: { type: String, required: true },
    images: [{ type: String }],
    helpful: { type: Number, default: 0 },
    notHelpful: { type: Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    isApproved: { type: Boolean, default: true },
    response: {
        author: { type: Schema.Types.ObjectId, ref: 'User' },
        content: String,
        createdAt: { type: Date, default: Date.now }
    },
    tags: [{ type: String }]
}, { timestamps: true });
// Create indexes
reviewSchema.index({ user: 1, createdAt: -1 });
reviewSchema.index({ booking: 1 });
reviewSchema.index({ rating: 1 });
reviewSchema.index({ isApproved: 1, createdAt: -1 });
export const Review = mongoose.model("Review", reviewSchema);
//# sourceMappingURL=Review.js.map