import mongoose, { Document } from "mongoose";
export interface IItinerary extends Document {
    title: string;
    description: string;
    destinationId: mongoose.Types.ObjectId;
    startDate: string;
    endDate: string;
    isPublic: boolean;
    days: {
        dayNumber: number;
        title: string;
        date: string;
        activities: {
            type: 'activity' | 'transport' | 'accommodation';
            title: string;
            description: string;
            startTime: string;
            endTime: string;
            location: string;
            cost: number;
            bookingReference: string;
            notes: string;
            order: number;
        }[];
    }[];
    createdBy: mongoose.Types.ObjectId;
    shareId?: string;
    qrCode?: string;
    pdfUrl?: string;
}
declare const _default: mongoose.Model<IItinerary, {}, {}, {}, mongoose.Document<unknown, {}, IItinerary, {}, {}> & IItinerary & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=Itinerary.d.ts.map