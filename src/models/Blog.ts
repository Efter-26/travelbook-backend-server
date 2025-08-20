import mongoose, { Schema, Document } from "mongoose";

export interface IBlog extends Document {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: mongoose.Types.ObjectId;
  featuredImage: string;
  images: string[];
  category: string;
  tags: string[];
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  publishedAt?: Date;
  readTime: number; // in minutes
  views: number;
  likes: number;
  comments: {
    user: mongoose.Types.ObjectId;
    content: string;
    createdAt: Date;
  }[];
  
  // SEO fields
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  canonicalUrl?: string;
  
  // Social sharing
  socialImage?: string;
  socialDescription?: string;
  
  // Related content
  relatedDestinations: mongoose.Types.ObjectId[];
  relatedPackages: mongoose.Types.ObjectId[];
  
  // Meta fields
  isFeatured: boolean;
  allowComments: boolean;
}

const blogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    content: { type: String, required: true },
    excerpt: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    featuredImage: { type: String, required: true },
    images: [{ type: String }],
    category: { type: String, required: true, index: true },
    tags: [{ type: String, index: true }],
    status: { 
      type: String, 
      enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'], 
      default: 'DRAFT' 
    },
    publishedAt: Date,
    readTime: { type: Number, default: 5 },
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    comments: [{
      user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      content: { type: String, required: true },
      createdAt: { type: Date, default: Date.now }
    }],
    
    // SEO fields
    seoTitle: { type: String },
    seoDescription: { type: String },
    seoKeywords: [{ type: String }],
    canonicalUrl: String,
    
    // Social sharing
    socialImage: String,
    socialDescription: String,
    
    // Related content
    relatedDestinations: [{ type: Schema.Types.ObjectId, ref: 'Destination' }],
    relatedPackages: [{ type: Schema.Types.ObjectId, ref: 'Package' }],
    
    // Meta fields
    isFeatured: { type: Boolean, default: false },
    allowComments: { type: Boolean, default: true }
  },
  { timestamps: true }
);

// Create compound index for search
blogSchema.index({ title: 'text', content: 'text', excerpt: 'text' });

// Pre-save middleware to generate slug if not provided
blogSchema.pre('save', function(next) {
  if (!this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

export const Blog = mongoose.model<IBlog>("Blog", blogSchema);
