import { Booking } from "../models/Booking.js";

// ==================================================
// 1. CREATE A NEW BOOKING REQUEST
//    Route: POST /api/bookings
// ==================================================
export async function createBooking(req, res) {
  try {
    const {
      branchId,
      pillarId,
      optionId,
      optionLabel,
      priceDzd,
      date,
      timeSlot,
      fullName,
      phone,
      notes,
      locale,
    } = req.body;

    // Save the booking request in MongoDB
    const booking = await Booking.create({
      branchId,
      pillarId,
      optionId,
      optionLabel,
      priceDzd,
      date,
      timeSlot,
      fullName,
      phone,
      notes: notes || "",
      locale: locale || "fr",
    });

    res.status(201).json({
      message: "Booking request saved successfully",
      data: booking,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to create booking",
      error: error.message,
    });
  }
}

// ==================================================
// 2. GET ALL BOOKINGS (Optional filters: branch, date)
//    Route: GET /api/bookings?branch=algiers&date=2026-12-28
// ==================================================
export async function getBookings(req, res) {
  try {
    const { branch, date } = req.query;

    // Build dynamic query filter based on URL params
    const filter = {};
    if (branch) filter.branchId = branch;
    if (date) filter.date = date;

    // Return newest bookings first
    const bookings = await Booking.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
}
