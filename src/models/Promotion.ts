import mongoose, { Schema, Document } from "mongoose";

export type PromotionType = 'PERCENTAGE' | 'FIXED_AMOUNT';
export type PromotionStatus = 'ACTIVE' | 'INACTIVE';

export interface IPromotion extends Document {
  code: string;
  name: string;
  description: string;
  type: PromotionType;
  value: number;
  minimumAmount?: number;
  startDate: Date;
  endDate: Date;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
  status: PromotionStatus;
  createdBy: mongoose.Types.ObjectId;
}

const promotionSchema = new Schema<IPromotion>(
  {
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
  },
  { timestamps: true }
);

// Create indexes (code index is already created by unique: true)
promotionSchema.index({ status: 1, isActive: 1 });
promotionSchema.index({ startDate: 1, endDate: 1 });

export const Promotion = mongoose.model<IPromotion>("Promotion", promotionSchema);
