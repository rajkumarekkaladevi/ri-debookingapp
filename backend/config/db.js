const { Pool } = require("pg");
require("dotenv").config();

console.log("HOST:", process.env.DB_HOST);
console.log("USER:", process.env.DB_USER);
console.log("PASSWORD:", process.env.DB_PASSWORD ? "Loaded" : "Missing");
console.log("DATABASE:", process.env.DB_NAME);
console.log("Password Length:", process.env.DB_PASSWORD?.length);

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: String(process.env.DB_PASSWORD).trim(),
  database: process.env.DB_NAME,
});

pool.connect()
  .then(() => {
    console.log("✅ PostgreSQL Connected");
  })
  .catch((err) => {
    console.error("❌ Database Connection Error");
    console.error(err.message);
  });

module.exports = pool;