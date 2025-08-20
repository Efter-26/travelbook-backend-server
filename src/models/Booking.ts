// models/Booking.ts
import mongoose, { Document, Schema, Model } from 'mongoose';

// Types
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
  
  // Cart item details (preserve all cart data)
  cartItemId: string;
  quantity: number;
  
  // Hotel-specific fields
  roomType?: string;
  checkIn?: Date;
  checkOut?: Date;
  
  // Flight-specific fields
  departure?: string;
  arrival?: string;
  departureTime?: string;
  arrivalTime?: string;
  class?: string;
  
  // Package-specific fields
  duration?: string;
  
  // Selected options from cart
  selectedOptions?: Record<string, any>;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

// Schemas
const guestInfoSchema = new Schema<IGuestInfo>({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  country: {
    type: String,
    required: true,
    trim: true
  },
  zipCode: {
    type: String,
    required: true,
    trim: true
  }
});

const paymentInfoSchema = new Schema<IPaymentInfo>({
  cardNumber: {
    type: String,
    required: true,
    trim: true
  },
  cardHolder: {
    type: String,
    required: true,
    trim: true
  },
  expiryDate: {
    type: String,
    required: true,
    trim: true
  },
  cvv: {
    type: String,
    required: true,
    trim: true
  }
});

const bookingSchema = new Schema<IBooking>({
  bookingNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['hotel', 'flight', 'package'],
    default: 'hotel'
  },
  status: {
    type: String,
    required: true,
    enum: ['pending', 'confirmed', 'cancelled', 'completed', 'refunded'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    required: true,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  guests: {
    type: Number,
    required: true,
    min: 1,
    default: 1
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    required: true,
    default: 'USD'
  },
  paymentMethod: {
    type: String,
    required: true,
    default: 'credit_card'
  },
  notes: {
    type: String,
    trim: true
  },
  guestInfo: {
    type: guestInfoSchema,
    required: true
  },
  paymentInfo: {
    type: paymentInfoSchema,
    required: true
  },
  
  // Cart item details
  cartItemId: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1
  },
  
  // Hotel-specific fields
  roomType: {
    type: String,
    trim: true
  },
  checkIn: {
    type: Date
  },
  checkOut: {
    type: Date
  },
  
  // Flight-specific fields
  departure: {
    type: String,
    trim: true
  },
  arrival: {
    type: String,
    trim: true
  },
  departureTime: {
    type: String,
    trim: true
  },
  arrivalTime: {
    type: String,
    trim: true
  },
  class: {
    type: String,
    trim: true
  },
  
  // Package-specific fields
  duration: {
    type: String,
    trim: true
  },
  
  // Selected options from cart
  selectedOptions: {
    type: Schema.Types.Mixed
  }
}, {
  timestamps: true
});

// Indexes
bookingSchema.index({ user: 1, createdAt: -1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ type: 1 });
bookingSchema.index({ cartItemId: 1 });

const Booking = mongoose.model<IBooking>('Booking', bookingSchema);

export { Booking };
export default Booking;