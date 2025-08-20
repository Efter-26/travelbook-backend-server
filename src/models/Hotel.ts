import mongoose, { Schema, Document } from "mongoose";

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

const hotelSchema = new Schema<IHotel>(
  {
    name: { type: String, required: true, index: true },
    description: { type: String, required: true },
    destination: { type: Schema.Types.ObjectId, ref: 'Destination', required: true },
    address: { type: String, required: true },
    coordinates: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true }
    },
    images: [{ type: String }],
    thumbnail: { type: String, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    priceRange: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
      currency: { type: String, default: 'USD' }
    },
    amenities: [{ type: String }],
    roomTypes: [{
      name: { type: String, required: true },
      description: { type: String },
      price: { type: Number, required: true },
      capacity: { type: Number, required: true },
      available: { type: Number, required: true }
    }],
    partner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    contactInfo: {
      phone: { type: String, required: true },
      email: { type: String, required: true },
      website: String
    },
    policies: {
      checkIn: { type: String, default: '2:00 PM' },
      checkOut: { type: String, default: '11:00 AM' },
      cancellation: { type: String, default: 'Free cancellation up to 24 hours before check-in' }
    },
    isActive: { type: Boolean, default: true },
    seoTitle: { type: String },
    seoDescription: { type: String },
    seoKeywords: [{ type: String }]
  },
  { timestamps: true }
);

// Create compound index for search
hotelSchema.index({ name: 'text', description: 'text', address: 'text' });

export const Hotel = mongoose.model<IHotel>("Hotel", hotelSchema);
