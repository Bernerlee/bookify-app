import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

import { getAdminDashboardController } from "../controllers/adminController.js";

const router = express.Router();

// Get admin dashboard statistics
router.get(
  "/dashboard",
  protect,
  authorizeRoles("ADMIN"),
  getAdminDashboardController,
);

export default router;
