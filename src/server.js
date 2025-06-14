// src/server.js
const express = require("express");
const path = require("path");
const multer = require("multer");
require("dotenv").config();
const configViewEngine = require("./config/viewsEngine");
const webRouters = require("./routes/web");
const connection = require("./config/database");
const http = require("http");
const setupWebSocket = require("./websocket");
const fs = require("fs");

const app = express();
const port = process.env.PORT || 8081;

// Cấu hình lưu trữ file ảnh
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "src", "public", "uploads");
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
      console.log("Created uploads directory:", uploadPath);
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Template engine
configViewEngine(app);

// Khai báo route
app.use("/", webRouters);

// Tạo server HTTP
const server = http.createServer(app);

// Tích hợp WebSocket (không xuất broadcastNewPost nữa)
setupWebSocket(server);

// Xử lý lỗi 404
app.use((req, res, next) => {
  res.status(404).json({ error: "Route not found" });
});

// Xử lý lỗi server
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// Khởi động server
server.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
