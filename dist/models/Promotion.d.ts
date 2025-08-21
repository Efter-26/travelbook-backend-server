import mongoose, { Document } from "mongoose";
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
export declare const Promotion: mongoose.Model<IPromotion, {}, {}, {}, mongoose.Document<unknown, {}, IPromotion, {}, {}> & IPromotion & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Promotion.d.ts.map