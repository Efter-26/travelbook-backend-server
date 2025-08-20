import mongoose, { Schema, Document } from "mongoose";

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

const flightSchema = new Schema<IFlight>({
  id: { type: String, required: true },
  flightNumber: { type: String, required: true },
  airline: { type: String, required: true },
  departure: {
    airport: { type: String, required: true },
    city: { type: String, required: true },
    time: { type: Date, required: true }
  },
  arrival: {
    airport: { type: String, required: true },
    city: { type: String, required: true },
    time: { type: Date, required: true }
  }
});

const hotelSchema = new Schema<IHotel>({
  id: { type: String, required: true },
  name: { type: String, required: true },
  address: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  roomType: { type: String, required: true },
  nights: { type: Number, required: true },
  amenities: [{ type: String }],
  images: [{ type: String }]
});

const activitySchema = new Schema<IActivity>({
  day: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true }
});

const tourGuideSchema = new Schema<ITourGuide>({
  id: { type: String, required: true },
  name: { type: String, required: true },
  language: [{ type: String }],
  phone: { type: String, required: true },
  email: { type: String, required: true },
  rating: { type: Number, required: true, min: 0, max: 5 }
});

const loyaltySchema = new Schema<ILoyalty>({
  pointsEarned: { type: Number, required: true },
  promoCodeApplicable: { type: Boolean, required: true },
  minPointsRequiredForPromo: { type: Number, required: true },
  availablePromoCodes: [{
    code: { type: String, required: true },
    discountPercentage: { type: Number, required: true },
    description: { type: String, required: true }
  }]
});

const availabilitySchema = new Schema<IAvailability>({
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  slotsAvailable: { type: Number, required: true }
});

const partnerSchema = new Schema<IPartner>({
  id: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  role: { type: String, required: true }
});

const packageSchema = new Schema<IPackage>({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  destination: {
    id: { type: String, required: true },
    name: { type: String, required: true },
    country: { type: String, required: true },
    city: { type: String, required: true },
    thumbnail: { type: String, required: true }
  },
  duration: {
    days: { type: Number, required: true },
    nights: { type: Number, required: true }
  },
  flights: [flightSchema],
  hotels: [hotelSchema],
  activities: [activitySchema],
  tourGuide: tourGuideSchema,
  price: {
    perPerson: {
      economy: { type: Number, required: true },
      business: { type: Number, required: true },
      first: { type: Number, required: true }
    },
    currency: { type: String, required: true, default: 'USD' }
  },
  loyalty: loyaltySchema,
  availability: availabilitySchema,
  partner: partnerSchema,
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Create indexes (id index is already created by unique: true)
packageSchema.index({ 'destination.name': 1 });
packageSchema.index({ isActive: 1 });
packageSchema.index({ 'partner.id': 1 });

export default mongoose.model<IPackage>("Package", packageSchema);
