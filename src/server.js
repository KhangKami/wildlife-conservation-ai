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
app.use(express.static(path.join(__dirname, "public"))); // Serve static files

// Template engine
configViewEngine(app);

// Khai báo route
app.use("/", webRouters);

// Định nghĩa route cho approve-post và delete-post
app.post("/handle/approve-post", (req, res, next) => {
  require("./controller/homeController").approvePost(req, res, next); // Gọi trực tiếp
});
app.post("/handle/delete-post", (req, res, next) => {
  require("./controller/homeController").deletePost(req, res, next); // Gọi trực tiếp
});
app.post("/api/posts/pending", (req, res, next) => {
  require("./controller/homeController").getPendingPosts(req, res, next); // Gọi trực tiếp
});

// Tạo server HTTP
const server = http.createServer(app);

// Tích hợp WebSocket và lấy broadcastNewPost
const { broadcastNewPost } = setupWebSocket(server);

// Xuất khẩu broadcastNewPost để homeController sử dụng (không cần import trực tiếp)
global.broadcastNewPost = broadcastNewPost; // Sử dụng global để tránh circular dependency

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
