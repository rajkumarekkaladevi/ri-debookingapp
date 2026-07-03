const adminModel = require("../models/adminModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ================= ADMIN LOGIN =================

const loginAdmin = async (req, res) => {

    try {

        const { username, password } = req.body;

        const admin = await adminModel.findAdmin(username);

        if (!admin) {

            return res.status(404).json({
                message: "Admin not found"
            });

        }

        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {

            return res.status(401).json({
                message: "Invalid Password"
            });

        }

        const token = jwt.sign(

            {
                id: admin.id
            },

            "mysecretkey",

            {
                expiresIn: "1d"
            }

        );

        res.json({

            message: "Admin Login Successful",

            token

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

// ================= DASHBOARD =================

const getDashboard = async (req, res) => {

    try {

        const dashboard = await adminModel.getDashboard();

        res.json(dashboard);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

// ================= USERS =================

const getUsers = async (req, res) => {

    try {

        const users = await adminModel.getUsers();

        res.json(users);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

// ================= DRIVERS =================

const getDrivers = async (req, res) => {

    try {

        const drivers = await adminModel.getDrivers();

        res.json(drivers);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

// ================= RIDES =================

const getRides = async (req, res) => {

    try {

        const rides = await adminModel.getRides();
        

        res.json(rides);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

module.exports = {

    loginAdmin,
    getDashboard,
    getUsers,
    getDrivers,
    getRides

};