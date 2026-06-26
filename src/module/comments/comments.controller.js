import { Router } from "express";
import {
  createBulkComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails,
} from "./comments.service.js";

const router = Router();

// Q1 Create a bulk of Comments
router.post("/comments", createBulkComments);

// Q2 Update content of a comment by its ID (only owner)
router.patch("/comments/:commentId", updateComment);

// Q3 Find or create a comment
router.post("/comments/find-or-create", findOrCreateComment);

// Q4 Search comments by word and return count
router.get("/comments/search", searchComments);

// Q5 Retrieve 3 most recent comments for a specific post
router.get("/comments/newest/:postId", getNewestComments);

// Q6 Get specific comment by PK with User and Post info
router.get("/comments/details/:id", getCommentDetails);

export default router;
