import { Router } from "express";
import { createPost, deletePost, getPostsDetails, getPostsCommentCount } from "./posts.service.js";

const router = Router();

// Q1 Create new Post (using new instance and save)
router.post("/posts", createPost);

// Q2 Delete a post by its id (only owner can delete)
router.delete("/posts/:postId", deletePost);

// Q3 Retrieve all posts with user details and associated comments
router.get("/posts/details", getPostsDetails);

// Q4 Retrieve all posts and count the number of comments
router.get("/posts/comment-count", getPostsCommentCount);

export default router;
