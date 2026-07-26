const pool = require("../config/db");

// ================= FIND ADMIN =================

const findAdmin = async (username) => {

    const result = await pool.query(
        "SELECT * FROM admins WHERE username = $1",
        [username]
    );

    return result.rows[0];

};

// ================= DASHBOARD =================

const getDashboard = async () => {

    const users = await pool.query(
        "SELECT COUNT(*) FROM users"
    );

    const drivers = await pool.query(
        "SELECT COUNT(*) FROM drivers"
    );

    const rides = await pool.query(
        "SELECT COUNT(*) FROM rides"
    );

    return {

        totalUsers: users.rows[0].count,

        totalDrivers: drivers.rows[0].count,

        totalRides: rides.rows[0].count

    };

};

// ================= USERS =================

const getUsers = async () => {

    const result = await pool.query(
        "SELECT * FROM users ORDER BY id DESC"
    );

    return result.rows;

};

// ================= DRIVERS =================

const getDrivers = async () => {

    const result = await pool.query(
        "SELECT * FROM drivers ORDER BY id DESC"
    );

    return result.rows;

};

// ================= RIDES =================

const getRides = async () => {

    const result = await pool.query(
        "SELECT * FROM rides ORDER BY id DESC"
    );

    return result.rows;

};

module.exports = {

    findAdmin,
    getDashboard,
    getUsers,
    getDrivers,
    getRides

};