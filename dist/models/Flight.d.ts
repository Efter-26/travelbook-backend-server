import mongoose, { Document } from "mongoose";
export interface IFlight extends Document {
    flightNumber: string;
    airline: string;
    departure: {
        airport: string;
        city: string;
        time: Date;
        terminal?: string;
    };
    arrival: {
        airport: string;
        city: string;
        time: Date;
        terminal?: string;
    };
    duration: number;
    price: {
        economy: number;
        business: number;
        first: number;
        currency: string;
    };
    availableSeats: {
        economy: number;
        business: number;
        first: number;
    };
    aircraft: string;
    partner: mongoose.Types.ObjectId;
    isActive: boolean;
    stops: number;
    baggageAllowance: {
        checked: string;
        carryOn: string;
    };
    amenities: string[];
}
export declare const Flight: mongoose.Model<IFlight, {}, {}, {}, mongoose.Document<unknown, {}, IFlight, {}, {}> & IFlight & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Flight.d.ts.map