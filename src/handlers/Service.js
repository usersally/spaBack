import { Service } from "../models/Service.js";

// ==================================================
// 1. GET ALL ACTIVE SERVICES (Optional branch filter)
//    Route: GET /api/services?branch=algiers
// ==================================================
export async function getServices(req, res) {
  try {
    const { branch } = req.query;

    // Build the MongoDB filter
    const filter = { isActive: true };
    if (branch === "algiers" || branch === "oran") {
      filter.availableBranches = branch;
    }

    // Fetch matching services from MongoDB
    const services = await Service.find(filter).sort({ id: 1 });

    res.status(200).json({
      count: services.length,
      data: services,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch services",
      error: error.message,
    });
  }
}

// ==================================================
// 2. GET SINGLE SERVICE PILLAR BY ID
//    Route: GET /api/services/:id (e.g., /api/services/hammam)
// ==================================================
export async function getServiceById(req, res) {
  try {
    const { id } = req.params;

    const service = await Service.findOne({ id, isActive: true });

    if (!service) {
      return res.status(404).json({
        message: `Service '${id}' not found`,
      });
    }

    res.status(200).json({ data: service });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch service",
      error: error.message,
    });
  }
}
