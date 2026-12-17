import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {
  createAppointmentController,
  getAllAppointmentsController,
  getAppointmentByIdController,
  updateAppointmentController,
  deleteAppointmentController,
  getMyAppointmentsController,
} from "../controllers/appointmentController.js";

const router = express.Router();

// Get the logged-in customer's appointments
// Keep this BEFORE /:id
router.get("/my-appointments", protect, getMyAppointmentsController);

// Create an appointment
router.post("/", createAppointmentController);

// Get all appointments
router.get("/", getAllAppointmentsController);

// Get an appointment by ID
router.get("/:id", getAppointmentByIdController);

// Update an appointment
router.put("/:id", updateAppointmentController);

// Delete an appointment
router.delete("/:id", deleteAppointmentController);

export default router;
