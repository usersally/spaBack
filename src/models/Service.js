import mongoose from "mongoose";

const serviceOptionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    labelFr: { type: String, required: true },
    labelEn: { type: String, required: true },
    durationLabel: { type: String },
    priceDzd: { type: Number, required: true },
    includesFr: [{ type: String }],
    includesEn: [{ type: String }],
  },
  { _id: false },
);

const serviceSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      enum: ["hammam", "massage", "headspa", "piscine", "yoga"],
    },
    titleFr: { type: String, required: true },
    titleEn: { type: String, required: true },
    descriptionFr: { type: String, required: true },
    descriptionEn: { type: String, required: true },
    policyNoteFr: { type: String },
    policyNoteEn: { type: String },
    scheduleFr: [{ type: String }],
    scheduleEn: [{ type: String }],
    availableBranches: [
      {
        type: String,
        enum: ["algiers", "oran"],
        required: true,
      },
    ],
    options: [serviceOptionSchema],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const Service = mongoose.model("Service", serviceSchema);
