import mongoose, { Document } from "mongoose";
export interface IHotel extends Document {
    name: string;
    description: string;
    destination: mongoose.Types.ObjectId;
    address: string;
    coordinates: {
        lat: number;
        lng: number;
    };
    images: string[];
    thumbnail: string;
    rating: number;
    priceRange: {
        min: number;
        max: number;
        currency: string;
    };
    amenities: string[];
    roomTypes: {
        name: string;
        description: string;
        price: number;
        capacity: number;
        available: number;
    }[];
    partner: mongoose.Types.ObjectId;
    contactInfo: {
        phone: string;
        email: string;
        website?: string;
    };
    policies: {
        checkIn: string;
        checkOut: string;
        cancellation: string;
    };
    isActive: boolean;
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
}
export declare const Hotel: mongoose.Model<IHotel, {}, {}, {}, mongoose.Document<unknown, {}, IHotel, {}, {}> & IHotel & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Hotel.d.ts.map