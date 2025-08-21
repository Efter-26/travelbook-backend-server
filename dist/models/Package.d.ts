import mongoose, { Document } from "mongoose";
export interface IFlight {
    id: string;
    flightNumber: string;
    airline: string;
    departure: {
        airport: string;
        city: string;
        time: Date;
    };
    arrival: {
        airport: string;
        city: string;
        time: Date;
    };
}
export interface IHotel {
    id: string;
    name: string;
    address: string;
    rating: number;
    roomType: string;
    nights: number;
    amenities: string[];
    images: string[];
}
export interface IActivity {
    day: number;
    title: string;
    description: string;
}
export interface ITourGuide {
    id: string;
    name: string;
    language: string[];
    phone: string;
    email: string;
    rating: number;
}
export interface ILoyalty {
    pointsEarned: number;
    promoCodeApplicable: boolean;
    minPointsRequiredForPromo: number;
    availablePromoCodes: {
        code: string;
        discountPercentage: number;
        description: string;
    }[];
}
export interface IAvailability {
    startDate: Date;
    endDate: Date;
    slotsAvailable: number;
}
export interface IPartner {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    role: string;
}
export interface IPackage extends Document {
    id: string;
    title: string;
    description: string;
    destination: {
        id: string;
        name: string;
        country: string;
        city: string;
        thumbnail: string;
    };
    duration: {
        days: number;
        nights: number;
    };
    flights: IFlight[];
    hotels: IHotel[];
    activities: IActivity[];
    tourGuide: ITourGuide;
    price: {
        perPerson: {
            economy: number;
            business: number;
            first: number;
        };
        currency: string;
    };
    loyalty: ILoyalty;
    availability: IAvailability;
    partner: IPartner;
    isActive: boolean;
}
declare const _default: mongoose.Model<IPackage, {}, {}, {}, mongoose.Document<unknown, {}, IPackage, {}, {}> & IPackage & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=Package.d.ts.map