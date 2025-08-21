import mongoose, { Document } from 'mongoose';
export interface IGuestInfo {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    zipCode: string;
}
export interface IPaymentInfo {
    cardNumber: string;
    cardHolder: string;
    expiryDate: string;
    cvv: string;
}
export type BookingType = 'hotel' | 'flight' | 'package';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'refunded';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export interface IBooking extends Document {
    bookingNumber: string;
    user: mongoose.Types.ObjectId;
    title: string;
    image: string;
    location: string;
    type: BookingType;
    status: BookingStatus;
    paymentStatus: PaymentStatus;
    startDate: Date;
    endDate: Date;
    guests: number;
    totalPrice: number;
    currency: string;
    paymentMethod: string;
    notes?: string;
    guestInfo: IGuestInfo;
    paymentInfo: IPaymentInfo;
    cartItemId: string;
    quantity: number;
    roomType?: string;
    checkIn?: Date;
    checkOut?: Date;
    departure?: string;
    arrival?: string;
    departureTime?: string;
    arrivalTime?: string;
    class?: string;
    duration?: string;
    selectedOptions?: Record<string, any>;
    createdAt: Date;
    updatedAt: Date;
}
declare const Booking: mongoose.Model<IBooking, {}, {}, {}, mongoose.Document<unknown, {}, IBooking, {}, {}> & IBooking & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export { Booking };
export default Booking;
//# sourceMappingURL=Booking.d.ts.map