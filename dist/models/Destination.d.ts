import mongoose, { Document } from "mongoose";
export interface IDestination extends Document {
    name: string;
    description: string;
    country: string;
    city: string;
    images: string[];
    thumbnail: string;
    coordinates: {
        lat: number;
        lng: number;
    };
    climate: string;
    bestTimeToVisit: string;
    currency: string;
    localLanguage: string;
    timezone: string;
    attractions: {
        name: string;
        description: string;
        images: string[];
    }[];
    tags: string[];
    isActive: boolean;
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
}
export declare const Destination: mongoose.Model<IDestination, {}, {}, {}, mongoose.Document<unknown, {}, IDestination, {}, {}> & IDestination & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Destination.d.ts.map