import express from "express";
import {
  register,
  login,
  getProfile,
  adminDashboard,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

// Protected route
router.get("/profile", protect, getProfile);

router.get(
  "/admin-dashboard",
  protect,
  authorizeRoles("ADMIN"),
  adminDashboard,
);

export default router;
