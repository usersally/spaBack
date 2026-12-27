import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import bookingRoutes from "./routes/Booking.js";
import serviceRoutes from "./routes/Service.js";

// ==================================================
// 1. APP & ENVIRONMENT SETUP
// ==================================================
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "http://localhost:3000";

// ==================================================
// 2. MIDDLEWARES (CORS & JSON parsing)
// ==================================================
app.use(
  cors({
    origin: ALLOWED_ORIGIN,
    credentials: true,
  }),
);
app.use(express.json());

// ==================================================
// 3. API ROUTES
// ==================================================
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "spa-miu-api",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/bookings", bookingRoutes);
app.use("/api/services", serviceRoutes);

// ==================================================
// 4. 404 & GLOBAL ERROR HANDLERS
//    Always returns clean JSON instead of HTML error pages
// ==================================================
app.use((req, res) => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

// ==================================================
// 5. CONNECT TO MONGODB & START SERVER
// ==================================================
async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Spa Miu API running on http://localhost:${PORT}`);
  });
}

startServer();
