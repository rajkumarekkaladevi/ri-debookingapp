
const express = require("express");

const router = express.Router();

const {
    loginAdmin,
    getDashboard,
    getUsers,
    getDrivers,
    getRides
} = require("../controllers/adminController");

// Admin Login
router.post("/login", loginAdmin);

// Dashboard
router.get("/dashboard", getDashboard);

// Users
router.get("/users", getUsers);

// Drivers
router.get("/drivers", getDrivers);

// Rides
router.get("/rides", getRides);

module.exports = router;