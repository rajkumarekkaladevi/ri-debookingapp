const db = require("../config/db");

// ================= CREATE RIDE =================

const createRide = async (user_id, pickup, destination, fare) => {

    const result = await db.query(
        `INSERT INTO rides(user_id, pickup, destination, fare)
         VALUES($1,$2,$3,$4)
         RETURNING *`,
        [user_id, pickup, destination, fare]
    );

    return result.rows[0];

};

// ================= FIND RIDE =================

const findRideById = async (id) => {

    const result = await db.query(
        "SELECT * FROM rides WHERE id=$1",
        [id]
    );

    return result.rows[0];

};

// ================= ASSIGN DRIVER =================

const assignDriver = async (rideId, driverId) => {

    const result = await db.query(

        `UPDATE rides
         SET driver_id=$1,
             status='accepted'
         WHERE id=$2
         RETURNING *`,

        [driverId, rideId]

    );

    return result.rows[0];

};

// ================= UPDATE STATUS =================

const updateRideStatus = async (rideId, status) => {

    const result = await db.query(

        `UPDATE rides
         SET status=$1
         WHERE id=$2
         RETURNING *`,

        [status, rideId]

    );

    return result.rows[0];

};

// ================= USER RIDE HISTORY =================

const getRideHistory = async (userId) => {

    const result = await db.query(

        `SELECT

            r.*,

            d.full_name,

            d.mobile,

            d.vehicle_type,

            d.vehicle_model,

            d.vehicle_number

        FROM rides r

        LEFT JOIN drivers d
        ON r.driver_id=d.id

        WHERE r.user_id=$1

        ORDER BY r.created_at DESC`,

        [userId]

    );

    return result.rows;

};

// ================= PENDING RIDES =================

const getPendingRides = async () => {

    const result = await db.query(

        `SELECT *

         FROM rides

         WHERE status='pending'

         ORDER BY created_at ASC`

    );

    return result.rows;

};

// ================= DRIVER RIDES =================

const getDriverRides = async (driverId) => {

    const result = await db.query(

        `SELECT *

         FROM rides

         WHERE driver_id=$1

         ORDER BY created_at DESC`,

        [driverId]

    );

    return result.rows;

};

// ================= DRIVER HISTORY =================

const getDriverHistory = async (driverId) => {

    const result = await db.query(

        `SELECT *

         FROM rides

         WHERE driver_id=$1

         AND status='completed'

         ORDER BY created_at DESC`,

        [driverId]

    );

    return result.rows;

};

module.exports = {

    createRide,
    findRideById,
    assignDriver,
    updateRideStatus,
    getRideHistory,
    getPendingRides,
    getDriverRides,
    getDriverHistory

};