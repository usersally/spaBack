import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    branchId: {
      type: String,
      required: true,
      enum: ["algiers", "oran"],
    },
    pillarId: {
      type: String,
      required: true,
      enum: ["hammam", "massage", "headspa", "piscine", "yoga"],
    },
    optionId: {
      type: String,
      required: true,
    },
    optionLabel: {
      type: String,
      required: true,
    },
    priceDzd: {
      type: Number,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    timeSlot: {
      type: String,
      required: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    notes: {
      type: String,
      default: "",
      trim: true,
    },
    locale: {
      type: String,
      enum: ["fr", "en"],
      default: "fr",
    },
  },
  { timestamps: true },
);

export const Booking = mongoose.model("Booking", bookingSchema);
