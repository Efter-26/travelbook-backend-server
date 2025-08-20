import mongoose, { Schema, Document } from "mongoose";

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

const destinationSchema = new Schema<IDestination>(
  {
    name: { type: String, required: true, index: true },
    description: { type: String, required: true },
    country: { type: String, required: true, index: true },
    city: { type: String, required: true, index: true },
    images: [{ type: String }],
    thumbnail: { type: String, required: true },
    coordinates: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true }
    },
    climate: { type: String },
    bestTimeToVisit: { type: String },
    currency: { type: String },
    localLanguage: { type: String },
    timezone: { type: String },
    attractions: [{
      name: { type: String, required: true },
      description: { type: String },
      images: [{ type: String }]
    }],
    tags: [{ type: String, index: true }],
    isActive: { type: Boolean, default: true },
    seoTitle: { type: String },
    seoDescription: { type: String },
    seoKeywords: [{ type: String }]
  },
  { timestamps: true }
);

// Create compound index for search
destinationSchema.index({ name: 'text', description: 'text', country: 'text', city: 'text' });

export const Destination = mongoose.model<IDestination>("Destination", destinationSchema);
