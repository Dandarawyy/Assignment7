import { Router } from "express";
import {
  signUp,
  createOrUpdate,
  getUserByEmail,
  getUserById,
} from "./user.service.js";

const router = Router();

router.get("/check-health", (req, res) => {
  res.json({ message: "api is running" });
});

// Q1: POST /users/signup - Create a new user (build and save)
router.post("/users/signup", signUp);

// Q2: PUT /users/:id - Create or update based on PK with skip validation
router.put("/users/:id", createOrUpdate);

// Q3: GET /users/by-email - Find a user by their email address
router.get("/users/by-email", getUserByEmail);

// Q4: GET /user/:id - Retrieve a user by PK, excluding "role" field
router.get("/user/:id", getUserById);

export default router;