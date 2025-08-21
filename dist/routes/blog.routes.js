import { Router } from "express";
import { getBlogPosts, getBlogPost, createBlogPost, updateBlogPost, deleteBlogPost, getFeaturedPosts, getPostsByCategory, getPostsByTag, searchBlogPosts, getBlogCategories, getBlogTags, addComment, likeBlogPost } from "../controllers/blog.controller.js";
import { authenticate } from "../middleware/auth.js";
import { authorize } from "../middleware/rbac.js";
const router = Router();
// Public routes
router.get("/", getBlogPosts);
router.get("/featured", getFeaturedPosts);
router.get("/categories", getBlogCategories);
router.get("/tags", getBlogTags);
router.get("/search", searchBlogPosts);
router.get("/category/:category", getPostsByCategory);
router.get("/tag/:tag", getPostsByTag);
router.get("/:slug", getBlogPost);
// Protected routes (Authenticated users)
router.post("/:id/comments", authenticate, addComment);
router.post("/:id/like", authenticate, likeBlogPost);
// Protected routes (Admin/Author only)
router.post("/", authenticate, authorize('ADMIN', 'SUPER_ADMIN'), createBlogPost);
router.put("/:id", authenticate, authorize('ADMIN', 'SUPER_ADMIN'), updateBlogPost);
router.delete("/:id", authenticate, authorize('ADMIN', 'SUPER_ADMIN'), deleteBlogPost);
export default router;
//# sourceMappingURL=blog.routes.js.map