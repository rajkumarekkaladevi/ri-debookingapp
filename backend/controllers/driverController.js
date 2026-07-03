const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const driverModel = require("../models/driverModel");
const rideModel = require("../models/rideModel");

// ================= REGISTER DRIVER =================

const registerDriver = async (req, res) => {
    try {

        const {
            full_name,
            mobile,
            email,
            password,
            vehicle_type,
            vehicle_model,
            vehicle_number,
            license_number
        } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const driver = await driverModel.createDriver(
            full_name,
            mobile,
            email,
            hashedPassword,
            vehicle_type,
            vehicle_model,
            vehicle_number,
            license_number
        );

        const { password: pwd, ...driverData } = driver;

        res.status(201).json({
            message: "Driver Registered Successfully",
            driver: driverData
        });

    } catch (error) {

        console.log(error);

        if (error.code === "23505") {
            return res.status(409).json({
                message: "Driver already exists"
            });
        }

        res.status(500).json({
            message: error.message
        });

    }
};

// ================= LOGIN DRIVER =================

const loginDriver = async (req, res) => {

    try {

        const { email, password } = req.body;

        const driver = await driverModel.findDriverByEmail(email);

        if (!driver) {
            return res.status(404).json({
                message: "Driver not found"
            });
        }

        const isMatch = await bcrypt.compare(password, driver.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            { id: driver.id },
            "mysecretkey",
            { expiresIn: "365d" }
        );

        const { password: pwd, ...driverData } = driver;

        res.json({
            message: "Driver Login Successful",
            token,
            driver: driverData
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= DRIVER PROFILE =================

const getDriverProfile = async (req, res) => {

    try {

        const driver = await driverModel.findDriverById(req.user.id);

        if (!driver) {

            return res.status(404).json({
                message: "Driver not found"
            });

        }

        const { password: pwd, ...driverData } = driver;

        res.json(driverData);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= DRIVER RIDES =================

const getDriverRides = async (req, res) => {

    try {

        const rides = await rideModel.getDriverRides(req.user.id);

        res.json(rides);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= DRIVER HISTORY =================

const getDriverHistory = async (req, res) => {

    try {

        const rides = await rideModel.getDriverHistory(req.user.id);

        res.json(rides);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= GO ONLINE =================

const goOnline = async (req, res) => {

    try {

        const driver = await driverModel.updateDriverStatus(
            req.user.id,
            true
        );

        res.json({
            message: "Driver is Online",
            driver
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= GO OFFLINE =================

const goOffline = async (req, res) => {

    try {

        const driver = await driverModel.updateDriverStatus(
            req.user.id,
            false
        );

        res.json({
            message: "Driver is Offline",
            driver
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= UPDATE DRIVER LOCATION =================

const updateDriverLocation = async (req, res) => {

    try {

        console.log("========== DRIVER LOCATION ==========");
        console.log("User:", req.user);
        console.log("Body:", req.body);

        const driverId = req.user.id;

        const {
            latitude,
            longitude
        } = req.body;

        const result = await driverModel.updateLocation(
            driverId,
            latitude,
            longitude
        );

        console.log("Saved:", result);

        res.json({
            message: "Driver Location Updated",
            location: result
        });

    } catch (error) {

        console.log("========== ERROR ==========");
        console.log(error);
        console.log(error.stack);

        res.status(500).json({
            message: error.message
        });

    }

};
// Nearby Drivers

const getNearbyDrivers = async (req,res)=>{

    try{

        const drivers =
        await driverModel.getNearbyDrivers();

        res.json(drivers);

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:error.message

        });

    }

};
// ================= EXPORTS =================

module.exports = {
    registerDriver,
    loginDriver,
    getDriverProfile,
    goOnline,
    goOffline,
    getDriverRides,
    getDriverHistory,
    updateDriverLocation,
    getNearbyDrivers

};