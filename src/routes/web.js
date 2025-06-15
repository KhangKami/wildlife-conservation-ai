const express = require("express");
const router = express.Router();
const {
  getHomePage,
  renderHomePage,
  getSpeciesData,
  renderWildData,
  renderLogin,
  loginUser,
  registerUser,
  createPost,
  getAllPosts,
  getPostInteractions,
  checkIfLiked,
  likePost,
  commentPost,
  renderForum,
  renderApprovePosts,
  getPendingPosts,
  approvePost,
  deletePost,
  rendertintuc1,
  rendertintuc2,
  rendertintuc3,
  uploadImage,
  getUserPosts,
  deleteUserPost,
} = require("../controller/homeController");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "..", "public", "uploads"); // Đường dẫn khớp với server.js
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

router.get("/", getHomePage);
router.get("/homePage", renderHomePage);
router.get("/api/species", getSpeciesData);
router.get("/wildData", renderWildData);
router.get("/login", renderLogin);
router.post("/handle/login", loginUser);
router.post("/handle/register", registerUser);
router.post("/api/posts", upload.single("image"), createPost); // Sử dụng upload cho createPost
router.get("/api/posts", getAllPosts);
router.get("/api/posts/:postId", getPostInteractions);
router.get("/api/posts/:postId/liked", checkIfLiked);
router.post("/api/likes", likePost);
router.post("/api/comments", commentPost);
router.get("/forum", renderForum);
router.get("/admin/approve-posts", renderApprovePosts);
router.post("/api/posts/pending", getPendingPosts);
router.post("/handle/approve-post", approvePost);
router.post("/handle/delete-post", deletePost);
router.get("/posts/user", getUserPosts);
router.post("/api/posts/delete", deleteUserPost); // Đảm bảo route khớp
router.get("/tintuc1", rendertintuc1);
router.get("/tintuc2", rendertintuc2);
router.get("/tintuc3", rendertintuc3);

const uploadAnh = multer({ storage: multer.memoryStorage() }); // Giữ nguyên cho uploadImage
router.post("/upload", uploadAnh.single("image"), uploadImage);

module.exports = router;
