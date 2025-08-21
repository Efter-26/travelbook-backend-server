import mongoose, { Schema } from "mongoose";
const promotionSchema = new Schema({
    code: { type: String, required: true, unique: true, uppercase: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    type: {
        type: String,
        enum: ['PERCENTAGE', 'FIXED_AMOUNT'],
        required: true
    },
    value: { type: Number, required: true },
    minimumAmount: Number,
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    usageLimit: { type: Number, required: true },
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    status: {
        type: String,
        enum: ['ACTIVE', 'INACTIVE'],
        default: 'ACTIVE'
    },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
// Create indexes (code index is already created by unique: true)
promotionSchema.index({ status: 1, isActive: 1 });
promotionSchema.index({ startDate: 1, endDate: 1 });
export const Promotion = mongoose.model("Promotion", promotionSchema);
//# sourceMappingURL=Promotion.js.map