// src/config/database.js
const mysql = require("mysql2");
require("dotenv").config();

// Bật SSL khi kết nối TiDB Cloud (hoặc khi đặt DB_SSL=true).
// Chạy local với MySQL Docker thì không bật.
const useSSL =
  process.env.DB_SSL === "true" ||
  (process.env.DB_HOST || "").includes("tidbcloud.com");

const connection = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  charset: "utf8mb4",
  waitForConnections: true,
  connectionLimit: 10,
  ssl: useSSL
    ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
    : undefined,
});

connection.getConnection((err, conn) => {
  if (err) return console.error("Database connection error:", err.message);
  console.log("Connected to MySQL database");
  conn.release();
});

module.exports = connection;