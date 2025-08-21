import mongoose, { Document } from "mongoose";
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
    readTime: number;
    views: number;
    likes: number;
    comments: {
        user: mongoose.Types.ObjectId;
        content: string;
        createdAt: Date;
    }[];
    seoTitle: string;
    seoDescription: string;
    seoKeywords: string[];
    canonicalUrl?: string;
    socialImage?: string;
    socialDescription?: string;
    relatedDestinations: mongoose.Types.ObjectId[];
    relatedPackages: mongoose.Types.ObjectId[];
    isFeatured: boolean;
    allowComments: boolean;
}
export declare const Blog: mongoose.Model<IBlog, {}, {}, {}, mongoose.Document<unknown, {}, IBlog, {}, {}> & IBlog & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Blog.d.ts.map