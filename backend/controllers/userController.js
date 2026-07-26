const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

// Register User
const registerUser = async (req, res) => {

    try {

        const { full_name, mobile, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.createUser(
            full_name,
            mobile,
            email,
            hashedPassword
        );

        const { password: pwd, ...userData } = user;

        res.status(201).json({
            message: "User Registered Successfully",
            user: userData
        });

    } catch (error) {

        if (error.code === "23505") {
            return res.status(409).json({
                message: "Mobile or Email already exists"
            });
        }

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

// Login User
const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await userModel.findUserByEmail(email);

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {

            return res.status(401).json({
                message: "Invalid Password"
            });

        }

        const token = jwt.sign(

            {
                id: user.id
            },

            "mysecretkey",

            {
                expiresIn: "1d"
            }

        );

        const { password: pwd, ...userData } = user;

        res.status(200).json({

            message: "Login Successful",

            token,

            user: userData

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

// Get Profile
const getProfile = async (req, res) => {

    try {

        const user = await userModel.findUserById(req.user.id);

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        const { password: pwd, ...userData } = user;

        res.status(200).json(userData);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

module.exports = {
    registerUser,
    loginUser,
    getProfile
};