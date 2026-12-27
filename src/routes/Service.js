import { Router } from "express";
import { getServices, getServiceById } from "../handlers/Service.js";

const router = Router();

// GET /api/services — List all services (optional ?branch=algiers|oran)
router.get("/", getServices);

// GET /api/services/:id — Get one service pillar by id
router.get("/:id", getServiceById);

export default router;
