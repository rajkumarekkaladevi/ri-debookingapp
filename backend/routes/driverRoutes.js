const express = require("express");

const router = express.Router();

const {
    registerDriver,
    loginDriver,
    getDriverProfile,
    goOnline,
    goOffline,
    getDriverRides,
    getDriverHistory,
    updateDriverLocation,
    getNearbyDrivers
} = require("../controllers/driverController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", registerDriver);
router.post("/login", loginDriver);
router.get("/profile", authMiddleware, getDriverProfile);
router.put("/online", authMiddleware, goOnline);
router.put("/offline", authMiddleware, goOffline);
router.get("/rides", authMiddleware, getDriverRides);
router.get("/history", authMiddleware, getDriverHistory);
router.put("/location", authMiddleware, updateDriverLocation);
router.get("/nearby", authMiddleware, getNearbyDrivers);

module.exports = router;