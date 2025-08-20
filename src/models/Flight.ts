import mongoose, { Schema, Document } from "mongoose";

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
  duration: number; // in minutes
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

const flightSchema = new Schema<IFlight>(
  {
    flightNumber: { type: String, required: true, index: true },
    airline: { type: String, required: true, index: true },
    departure: {
      airport: { type: String, required: true },
      city: { type: String, required: true },
      time: { type: Date, required: true },
      terminal: String
    },
    arrival: {
      airport: { type: String, required: true },
      city: { type: String, required: true },
      time: { type: Date, required: true },
      terminal: String
    },
    duration: { type: Number, required: true },
    price: {
      economy: { type: Number, required: true },
      business: { type: Number, required: true },
      first: { type: Number, required: true },
      currency: { type: String, default: 'USD' }
    },
    availableSeats: {
      economy: { type: Number, required: true },
      business: { type: Number, required: true },
      first: { type: Number, required: true }
    },
    aircraft: { type: String },
    partner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    isActive: { type: Boolean, default: true },
    stops: { type: Number, default: 0 },
    baggageAllowance: {
      checked: { type: String, default: '20kg' },
      carryOn: { type: String, default: '7kg' }
    },
    amenities: [{ type: String }]
  },
  { timestamps: true }
);

// Create compound index for search
flightSchema.index({ 
  'departure.city': 'text', 
  'arrival.city': 'text', 
  airline: 'text',
  flightNumber: 'text'
});

export const Flight = mongoose.model<IFlight>("Flight", flightSchema);
