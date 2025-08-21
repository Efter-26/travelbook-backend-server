import mongoose, { Document } from "mongoose";
export interface IReview extends Document {
    user: mongoose.Types.ObjectId;
    booking: mongoose.Types.ObjectId;
    rating: number;
    title: string;
    content: string;
    images: string[];
    helpful: number;
    notHelpful: number;
    isVerified: boolean;
    isApproved: boolean;
    response?: {
        author: mongoose.Types.ObjectId;
        content: string;
        createdAt: Date;
    };
    tags: string[];
}
export declare const Review: mongoose.Model<IReview, {}, {}, {}, mongoose.Document<unknown, {}, IReview, {}, {}> & IReview & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Review.d.ts.map