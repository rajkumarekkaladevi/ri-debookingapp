const db = require("../config/db");

// Create User
const createUser = async (full_name, mobile, email, password) => {

    const result = await db.query(

        `INSERT INTO users(full_name,mobile,email,password)
         VALUES($1,$2,$3,$4)
         RETURNING *`,

        [full_name, mobile, email, password]

    );

    return result.rows[0];

};

// Find User By Email
const findUserByEmail = async (email) => {

    const result = await db.query(

        "SELECT * FROM users WHERE email=$1",

        [email]

    );

    return result.rows[0];

};

// Find User By ID
const findUserById = async (id) => {

    const result = await db.query(

        "SELECT * FROM users WHERE id=$1",

        [id]

    );

    return result.rows[0];

};

module.exports = {

    createUser,

    findUserByEmail,

    findUserById

};