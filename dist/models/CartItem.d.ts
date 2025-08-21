import { Request } from 'express';
export interface CartItem {
    id: string;
    type: 'hotel' | 'flight' | 'package';
    title: string;
    image: string;
    location?: string;
    price: number;
    currency: string;
    quantity: number;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
    roomType?: string;
    departure?: string;
    arrival?: string;
    departureTime?: string;
    arrivalTime?: string;
    passengers?: number;
    class?: string;
    duration?: string;
    startDate?: string;
    endDate?: string;
    selectedOptions?: Record<string, any>;
    notes?: string;
}
export interface CreateBookingRequest {
    bookingNumber: string;
    title: string;
    image: string;
    location: string;
    type: 'hotel' | 'flight' | 'package';
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'refunded';
    paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
    startDate: string;
    endDate: string;
    guests: number;
    totalPrice: number;
    currency: string;
    paymentMethod: string;
    notes?: string;
    guestInfo: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        address: string;
        city: string;
        country: string;
        zipCode: string;
    };
    paymentInfo: {
        cardNumber: string;
        cardHolder: string;
        expiryDate: string;
        cvv: string;
    };
    roomType?: string;
    checkIn?: string;
    checkOut?: string;
    departure?: string;
    arrival?: string;
    departureTime?: string;
    arrivalTime?: string;
    class?: string;
    duration?: string;
}
export interface CreateMultipleBookingsRequest {
    cartItems: CartItem[];
    guestInfo: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        address: string;
        city: string;
        country: string;
        zipCode: string;
    };
    paymentInfo: {
        cardNumber: string;
        cardHolder: string;
        expiryDate: string;
        cvv: string;
    };
    bookingNotes?: string;
}
export interface BookingQueryParams {
    page?: string;
    limit?: string;
    status?: string;
    type?: string;
}
export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    pagination?: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
    error?: string;
}
export interface AuthenticatedRequest extends Request {
    user?: {
        sub: string;
        role: "SUPER_ADMIN" | "ADMIN" | "PARTNER" | "CUSTOMER";
        id?: string;
        name?: string;
        email?: string;
    };
}
//# sourceMappingURL=CartItem.d.ts.map