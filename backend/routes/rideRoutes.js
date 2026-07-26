const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createRide,
    acceptRide,
    startRide,
    endRide,
    rideHistory,
    getPendingRides,
} = require("../controllers/rideController");

// Create Ride
router.post("/create", authMiddleware, createRide);

// Ride History
router.get("/history", authMiddleware, rideHistory);

// Pending Rides
router.get("/pending", getPendingRides);

// Accept Ride
router.put("/accept/:id", authMiddleware, acceptRide);

// Start Ride
router.put("/start/:id", authMiddleware, startRide);

// End Ride
router.put("/end/:id", authMiddleware, endRide);

module.exports = router;