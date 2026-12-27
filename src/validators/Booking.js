import { z } from "zod";

// ==================================================
// 1. ZOD SCHEMA FOR BOOKING REQUESTS
//    Validates incoming POST /api/bookings body
// ==================================================
export const createBookingSchema = z.object({
  branchId: z.enum(["algiers", "oran"]),
  pillarId: z.enum(["hammam", "massage", "headspa", "piscine", "yoga"]),
  optionId: z.string().min(1, "optionId is required").trim(),
  optionLabel: z.string().min(1, "optionLabel is required").trim(),
  priceDzd: z.number().positive("priceDzd must be a positive number"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "date must be in YYYY-MM-DD format"),
  timeSlot: z.string().min(1, "timeSlot is required").trim(),
  fullName: z.string().min(2, "fullName is required").trim(),
  phone: z.string().min(8, "phone number is too short").trim(),
  notes: z.string().max(500).optional().default(""),
  locale: z.enum(["fr", "en"]).optional().default("fr"),
});
