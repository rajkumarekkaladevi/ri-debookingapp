const rideModel = require("../models/rideModel");

// ================= CREATE RIDE =================

const createRide = async (req, res) => {
    try {
        const { pickup, destination, fare } = req.body;

        const ride = await rideModel.createRide(
            req.user.id,
            pickup,
            destination,
            fare
        );

        res.status(201).json({
            message: "Ride Created Successfully",
            ride,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server Error",
        });
    }
};

// ================= ACCEPT RIDE =================

const acceptRide = async (req, res) => {
    try {

        const ride = await rideModel.assignDriver(
            req.params.id,
            req.user.id
        );

        if (!ride) {
            return res.status(404).json({
                message: "Ride not found",
            });
        }

        res.json({
            message: "Ride Accepted",
            ride,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error",
        });

    }
};

// ================= START RIDE =================

const startRide = async (req, res) => {
    try {

        const ride = await rideModel.updateRideStatus(
            req.params.id,
            "started"
        );

        res.json({
            message: "Ride Started",
            ride,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error",
        });

    }
};

// ================= END RIDE =================

const endRide = async (req, res) => {
    try {

        const ride = await rideModel.updateRideStatus(
            req.params.id,
            "completed"
        );

        res.json({
            message: "Ride Completed",
            ride,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error",
        });

    }
};

// ================= RIDE HISTORY =================

const rideHistory = async (req, res) => {
    try {

        const rides = await rideModel.getRideHistory(req.user.id);

        res.json(rides);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error",
        });

    }
};
// ================= PENDING RIDES =================

const getPendingRides = async (req, res) => {

    try {

        const rides = await rideModel.getPendingRides();

        res.status(200).json({
            count: rides.length,
            rides
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};
module.exports = {
    createRide,
    acceptRide,
    startRide,
    endRide,
    getPendingRides,
    rideHistory,
};