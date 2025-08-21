import mongoose from "mongoose";
import { Blog } from "../models/Blog.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { BadRequestError, NotFoundError } from "../utils/errors.js";
// Get all blog posts with pagination and filters
export const getBlogPosts = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10, search, category, tags, status = 'PUBLISHED', isFeatured } = req.query;
    const query = { status };
    // Search functionality
    if (search) {
        query.$text = { $search: search };
    }
    // Filter by category
    if (category) {
        query.category = category;
    }
    // Filter by tags
    if (tags) {
        const tagArray = tags.split(',');
        query.tags = { $in: tagArray };
    }
    // Filter by featured
    if (isFeatured) {
        query.isFeatured = isFeatured === 'true';
    }
    const skip = (Number(page) - 1) * Number(limit);
    const posts = await Blog.find(query)
        .populate('author', 'name')
        .populate('relatedDestinations', 'name country city')
        .populate('relatedPackages', 'name')
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip(skip)
        .limit(Number(limit));
    const total = await Blog.countDocuments(query);
    res.status(200).json({
        success: true,
        data: posts,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
// Get single blog post by slug
export const getBlogPost = asyncHandler(async (req, res) => {
    const { slug } = req.params;
    const post = await Blog.findOne({ slug, status: 'PUBLISHED' })
        .populate('author', 'name')
        .populate('relatedDestinations', 'name country city thumbnail')
        .populate('relatedPackages', 'name thumbnail price');
    if (!post) {
        throw new NotFoundError('Blog post not found');
    }
    // Increment views
    post.views += 1;
    await post.save();
    res.status(200).json({
        success: true,
        data: post
    });
});
// Create new blog post (Admin/Author only)
export const createBlogPost = asyncHandler(async (req, res) => {
    // Add the author ID from the authenticated user
    req.body.author = req.user?.id;
    // Set publishedAt if status is PUBLISHED
    if (req.body.status === 'PUBLISHED' && !req.body.publishedAt) {
        req.body.publishedAt = new Date();
    }
    const post = await Blog.create(req.body);
    res.status(201).json({
        success: true,
        data: post
    });
});
// Update blog post (Admin/Author only)
export const updateBlogPost = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const post = await Blog.findById(id);
    if (!post) {
        throw new NotFoundError('Blog post not found');
    }
    // Check if user is the author or admin
    if (post.author.toString() !== req.user?.id &&
        req.user?.role !== 'ADMIN' &&
        req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Not authorized to update this post');
    }
    // Set publishedAt if status is being changed to PUBLISHED
    if (req.body.status === 'PUBLISHED' && post.status !== 'PUBLISHED') {
        req.body.publishedAt = new Date();
    }
    const updatedPost = await Blog.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    res.status(200).json({
        success: true,
        data: updatedPost
    });
});
// Delete blog post (Admin/Author only)
export const deleteBlogPost = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const post = await Blog.findById(id);
    if (!post) {
        throw new NotFoundError('Blog post not found');
    }
    // Check if user is the author or admin
    if (post.author.toString() !== req.user?.id &&
        req.user?.role !== 'ADMIN' &&
        req.user?.role !== 'SUPER_ADMIN') {
        throw new BadRequestError('Not authorized to delete this post');
    }
    await Blog.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: 'Blog post deleted successfully'
    });
});
// Get featured blog posts
export const getFeaturedPosts = asyncHandler(async (req, res) => {
    const { limit = 6 } = req.query;
    const posts = await Blog.find({
        status: 'PUBLISHED',
        isFeatured: true
    })
        .populate('author', 'name')
        .populate('relatedDestinations', 'name country city')
        .sort({ publishedAt: -1 })
        .limit(Number(limit));
    res.status(200).json({
        success: true,
        data: posts
    });
});
// Get blog posts by category
export const getPostsByCategory = asyncHandler(async (req, res) => {
    const { category } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    const posts = await Blog.find({
        category,
        status: 'PUBLISHED'
    })
        .populate('author', 'name')
        .populate('relatedDestinations', 'name country city')
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(Number(limit));
    const total = await Blog.countDocuments({
        category,
        status: 'PUBLISHED'
    });
    res.status(200).json({
        success: true,
        data: posts,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
// Get blog posts by tag
export const getPostsByTag = asyncHandler(async (req, res) => {
    const { tag } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    const posts = await Blog.find({
        tags: tag,
        status: 'PUBLISHED'
    })
        .populate('author', 'name')
        .populate('relatedDestinations', 'name country city')
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(Number(limit));
    const total = await Blog.countDocuments({
        tags: tag,
        status: 'PUBLISHED'
    });
    res.status(200).json({
        success: true,
        data: posts,
        pagination: {
            page: Number(page),
            limit: Number(limit),
            total,
            pages: Math.ceil(total / Number(limit))
        }
    });
});
// Search blog posts
export const searchBlogPosts = asyncHandler(async (req, res) => {
    const { q, limit = 10 } = req.query;
    if (!q) {
        throw new BadRequestError('Search query is required');
    }
    const posts = await Blog.find({
        $text: { $search: q },
        status: 'PUBLISHED'
    })
        .populate('author', 'name')
        .populate('relatedDestinations', 'name country city')
        .sort({ score: { $meta: 'textScore' } })
        .limit(Number(limit));
    res.status(200).json({
        success: true,
        data: posts
    });
});
// Get blog categories
export const getBlogCategories = asyncHandler(async (req, res) => {
    const categories = await Blog.distinct('category', { status: 'PUBLISHED' });
    res.status(200).json({
        success: true,
        data: categories
    });
});
// Get blog tags
export const getBlogTags = asyncHandler(async (req, res) => {
    const tags = await Blog.distinct('tags', { status: 'PUBLISHED' });
    res.status(200).json({
        success: true,
        data: tags
    });
});
// Add comment to blog post
export const addComment = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { content } = req.body;
    if (!content) {
        throw new BadRequestError('Comment content is required');
    }
    const post = await Blog.findById(id);
    if (!post) {
        throw new NotFoundError('Blog post not found');
    }
    if (!post.allowComments) {
        throw new BadRequestError('Comments are not allowed on this post');
    }
    if (!req.user?.id) {
        throw new BadRequestError('User ID is required');
    }
    post.comments.push({
        user: new mongoose.Types.ObjectId(req.user.id),
        content,
        createdAt: new Date()
    });
    await post.save();
    res.status(200).json({
        success: true,
        data: post
    });
});
// Like blog post
export const likeBlogPost = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const post = await Blog.findById(id);
    if (!post) {
        throw new NotFoundError('Blog post not found');
    }
    post.likes += 1;
    await post.save();
    res.status(200).json({
        success: true,
        data: { likes: post.likes }
    });
});
//# sourceMappingURL=blog.controller.js.map