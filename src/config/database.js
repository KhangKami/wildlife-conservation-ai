// src/config/database.js
const { Pool } = require("pg"); // Sử dụng thư viện pg cho PostgreSQL
require("dotenv").config();

// Tạo kết nối Pool cho PostgreSQL
const connection = new Pool({
  connectionString: process.env.DATABASE_URL, // Ưu tiên DATABASE_URL từ Render
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  ssl: {
    rejectUnauthorized: false, // Bỏ qua kiểm tra SSL (tùy chọn, cần kiểm tra với Render)
  },
  max: 10, // Giới hạn số kết nối tối đa
  idleTimeoutMillis: 30000, // Thời gian chờ kết nối không hoạt động (30 giây)
  connectionTimeoutMillis: 2000, // Thời gian chờ khi kết nối (2 giây)
  charset: "utf8",
});

// Kiểm tra lỗi kết nối (tùy chọn, có thể bỏ qua nếu không cần)
connection.connect((err) => {
  if (err) {
    console.error("Database connection error:", err.stack);
  } else {
    console.log("Connected to PostgreSQL database");
  }
});

module.exports = connection;
