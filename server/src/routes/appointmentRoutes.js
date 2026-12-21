import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

import {
  createAppointmentController,
  createMyAppointmentController,
  getAllAppointmentsController,
  getAppointmentByIdController,
  updateAppointmentController,
  deleteAppointmentController,
  getMyAppointmentsController,
  cancelMyAppointmentController,
} from "../controllers/appointmentController.js";

const router = express.Router();

// Get the logged-in customer's appointments
// Keep this BEFORE /:id
router.get("/my-appointments", protect, getMyAppointmentsController);

// Cancel an appointment belonging to the logged-in customer
router.patch(
  "/my-appointments/:id/cancel",
  protect,
  authorizeRoles("CUSTOMER"),
  cancelMyAppointmentController,
);

// Create an appointment
router.post(
  "/",
  protect,
  authorizeRoles("CUSTOMER"),
  createMyAppointmentController,
);

router.post(
  "/admin",
  protect,
  authorizeRoles("ADMIN"),
  createAppointmentController,
);

// Get all appointments
router.get("/", getAllAppointmentsController);

// Get an appointment by ID
router.get("/:id", getAppointmentByIdController);

// Update an appointment
router.put("/:id", updateAppointmentController);

// Delete an appointment
router.delete("/:id", deleteAppointmentController);

export default router;
