import { Router } from "express";
import { createBooking, getBookings } from "../handlers/Booking.js";
import { validateBody } from "../middlewares/validate.js";
import { requireAdminKey } from "../middlewares/admin.js";
import { createBookingSchema } from "../validators/Booking.js";

const router = Router();

// POST /api/bookings — Validate body, then save booking request
router.post("/", validateBody(createBookingSchema), createBooking);

// GET /api/bookings — List saved bookings (protected by x-admin-key)
router.get("/", requireAdminKey, getBookings);

export default router;
