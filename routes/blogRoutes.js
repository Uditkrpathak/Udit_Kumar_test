import express from "express";
import multer from "multer";
import authMiddleware from "../middleware/authMiddleware.js";
import {
    createBlog,
    getAllBlogs,
    getBlogById,
} from "../controllers/blogController.js";
import upload from '../middleware/uploadMiddleware.js'

const blogRouter = express.Router();

blogRouter.post("/blog", authMiddleware, upload.single("image"), createBlog);
blogRouter.get("/blogs", getAllBlogs);
blogRouter.get("/blogs/:id", getBlogById);

export default blogRouter;