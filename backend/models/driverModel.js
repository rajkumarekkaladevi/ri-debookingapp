const db = require("../config/db");

// ================= CREATE DRIVER =================

const createDriver = async (
    full_name,
    mobile,
    email,
    password,
    vehicle_type,
    vehicle_model,
    vehicle_number,
    license_number
) => {

    const result = await db.query(
        `INSERT INTO drivers
        (
            full_name,
            mobile,
            email,
            password,
            vehicle_type,
            vehicle_model,
            vehicle_number,
            license_number
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
        RETURNING *`,
        [
            full_name,
            mobile,
            email,
            password,
            vehicle_type,
            vehicle_model,
            vehicle_number,
            license_number
        ]
    );

    return result.rows[0];
};

// ================= FIND DRIVER BY EMAIL =================

const findDriverByEmail = async (email) => {

    const result = await db.query(
        "SELECT * FROM drivers WHERE email = $1",
        [email]
    );

    return result.rows[0];
};

// ================= FIND DRIVER BY ID =================

const findDriverById = async (id) => {

    const result = await db.query(
        "SELECT * FROM drivers WHERE id = $1",
        [id]
    );

    return result.rows[0];
};

// ================= UPDATE DRIVER STATUS =================

const updateDriverStatus = async (id, status) => {

    const result = await db.query(
        `UPDATE drivers
         SET is_online = $1
         WHERE id = $2
         RETURNING *`,
        [status, id]
    );

    return result.rows[0];
};
// Update Driver Location

const updateLocation = async (driverId, latitude, longitude) => {

    const existing = await db.query(
        "SELECT * FROM driver_locations WHERE driver_id = $1",
        [driverId]
    );

    if (existing.rows.length > 0) {

        const result = await db.query(
            `UPDATE driver_locations
             SET latitude = $1,
                 longitude = $2,
                 updated_at = CURRENT_TIMESTAMP
             WHERE driver_id = $3
             RETURNING *`,
            [latitude, longitude, driverId]
        );

        return result.rows[0];

    } else {

        const result = await db.query(
            `INSERT INTO driver_locations
             (driver_id, latitude, longitude)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [driverId, latitude, longitude]
        );

        return result.rows[0];

    }

};
// ================= GET ONLINE DRIVERS =================

const getOnlineDrivers = async () => {

    const result = await db.query(
        "SELECT * FROM drivers WHERE is_online = true"
    );

    return result.rows;
};
// Get Nearby Drivers

const getNearbyDrivers = async () => {

    const result = await db.query(

        `SELECT

            d.id,

            d.full_name,

            d.vehicle_number,

            dl.latitude,

            dl.longitude

        FROM drivers d

        JOIN driver_locations dl

        ON d.id = dl.driver_id

        WHERE d.is_online = true`

    );

    return result.rows;

};
// ================= EXPORTS =================

module.exports = {
    createDriver,
    findDriverByEmail,
    findDriverById,
    updateDriverStatus,
    getOnlineDrivers,
    updateLocation,
    getNearbyDrivers
};