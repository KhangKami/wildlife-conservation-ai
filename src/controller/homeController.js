// src/controller/homeController.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const axios = require("axios");
const FormData = require("form-data");
const connection = require("../config/database");
const { broadcastNewPost } = require("../server");

const getHomePage = (req, res) => {
  connection.query('SELECT * FROM user;', function (err, results) {
    if (err) {
      console.error("Error:", err);
      return res.status(500).json({ error: "Database query failed" });
    }
    let users = results;
    console.log(">>result: ", users);
    res.send(JSON.stringify(users));
  });
};

const renderHomePage = (req, res) => {
  res.render("homePage.ejs");
};

const getSpeciesData = (req, res) => {
  console.log("Executing query for species data...");
  connection.query("SELECT * FROM animalInformation;", function (err, results) {
    if (err) {
      console.error("Database Error:", err);
      return res
        .status(500)
        .json({ error: "Database query failed", details: err.message });
    }
    const species = results.map((item) => {
      let parsedProvinces = item.provinces;
      try {
        // provinces lưu dạng chuỗi JSON: ["Quảng Nam","Thừa Thiên Huế"]
        if (item.provinces) parsedProvinces = JSON.parse(item.provinces);
      } catch (parseError) {
        console.error(
          "Parse Error:",
          parseError,
          "Raw provinces:",
          item.provinces
        );
        parsedProvinces = item.provinces ? [item.provinces] : [];
      }
      // Frontend đọc cả camelCase lẫn chữ thường (di sản từ bản PostgreSQL)
      return {
        ...item,
        commonname: item.commonName,
        scientificname: item.scientificName,
        iucnstatus: item.iucnStatus,
        provinces: parsedProvinces,
      };
    });
    res.json(species);
  });
};

const renderWildData = (req, res) => {
  res.render("wildData.ejs");
};

const renderLogin = (req, res) => {
  res.render("login.ejs");
};

const loginUser = (req, res) => {
  const { username, password } = req.body;
  console.log("Attempting login - Username:", username, "Password:", password);
  connection.query(
    'SELECT id, name, role, password FROM user WHERE name = ?',
    [username],
    function (err, results) {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      console.log("Database result:", results);
      if (results.length > 0) {
        const user = results[0];
        console.log("Stored password:", user.password);
        if (user.password === password) {
          res.json({
            success: true,
            username: user.name,
            role: user.role,
            userId: user.id,
          });
        } else {
          res.status(401).json({
            success: false,
            message: "Tên đăng nhập hoặc mật khẩu không đúng!",
          });
        }
      } else {
        res.status(401).json({
          success: false,
          message: "Tên đăng nhập hoặc mật khẩu không đúng!",
        });
      }
    }
  );
};

const registerUser = (req, res) => {
  const { username, email, password } = req.body;
  connection.query(
    'SELECT * FROM user WHERE name = ? OR email = ?',
    [username, email],
    function (err, results) {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      if (results.length > 0) {
        return res.status(400).json({
          success: false,
          message: "Tên đăng nhập hoặc email đã tồn tại!",
        });
      }
      connection.query(
        "INSERT INTO user (name, email, password, role) VALUES (?, ?, ?, 'user')",
        [username, email, password],
        function (err, results) {
          if (err) {
            console.error("Error:", err);
            return res.status(500).json({ error: "Database query failed" });
          }
          res.json({ success: true, username });
        }
      );
    }
  );
};

const createPost = (req, res) => {
  const { userId, content } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : null;

  if (!userId || !content) {
    return res.status(400).json({ error: "User ID and content are required" });
  }

  connection.query(
    'SELECT id FROM user WHERE id = ?',
    [userId],
    (err, userResult) => {
      if (err) {
        console.error("Error checking user:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      if (userResult.length === 0) {
        return res.status(400).json({ error: "Invalid user ID" });
      }

      connection.query(
        "INSERT INTO posts (user_id, content, image, status) VALUES (?, ?, ?, 'pending')",
        [userId, content, image],
        (err, results) => {
          if (err) {
            console.error("Error inserting post:", err);
            return res
              .status(500)
              .json({ error: "Database query failed", details: err.message });
          }
          global.broadcastNewPost(); // Broadcast khi tạo bài mới
          res.json({ success: true, postId: results.insertId });
        }
      );
    }
  );
};

const getAllPosts = (req, res) => {
  connection.query(
    `SELECT p.post_id, p.user_id, u.name AS user_name, p.content, p.image, p.created_at, p.status
     FROM posts p
     JOIN user u ON p.user_id = u.id
     WHERE p.status = 'approved'`,
    (err, results) => {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      res.json(results);
    }
  );
};

const getPostInteractions = (req, res) => {
  const postId = req.params.postId;

  connection.query(
    `SELECT 
       (SELECT COUNT(*) FROM likes WHERE post_id = ?) AS count,
       (SELECT JSON_ARRAYAGG(
         JSON_OBJECT(
           'comment_id', c.comment_id,
           'user_id', c.user_id,
           'user_name', u.name,
           'content', c.content,
           'created_at', c.created_at
         )
       ) FROM comments c JOIN user u ON c.user_id = u.id WHERE c.post_id = ?) AS comments`,
    [postId, postId],
    function (err, results) {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      const commentsData = results[0].comments;
      const comments =
        typeof commentsData === "string"
          ? JSON.parse(commentsData)
          : commentsData || [];
      res.json({
        count: results[0].count || 0,
        comments: comments,
      });
    }
  );
};

const checkIfLiked = (req, res) => {
  const postId = req.params.postId;
  const userId = req.query.userId;

  if (!userId) {
    return res.json({ liked: false });
  }

  connection.query(
    "SELECT * FROM likes WHERE post_id = ? AND user_id = ?",
    [postId, userId],
    (err, results) => {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      res.json({ liked: results.length > 0 });
    }
  );
};

const likePost = (req, res) => {
  const { postId, userId } = req.body;

  if (!postId || !userId) {
    return res.status(400).json({ error: "Post ID and User ID are required" });
  }

  connection.query(
    "SELECT * FROM likes WHERE post_id = ? AND user_id = ?",
    [postId, userId],
    (err, results) => {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      if (results.length > 0) {
        connection.query(
          "DELETE FROM likes WHERE post_id = ? AND user_id = ?",
          [postId, userId],
          (err) => {
            if (err) {
              console.error("Error:", err);
              return res.status(500).json({ error: "Database query failed" });
            }
            res.json({ success: true, status: false });
          }
        );
      } else {
        connection.query(
          "INSERT INTO likes (post_id, user_id) VALUES (?, ?)",
          [postId, userId],
          (err) => {
            if (err) {
              console.error("Error:", err);
              return res.status(500).json({ error: "Database query failed" });
            }
            res.json({ success: true, status: true });
          }
        );
      }
    }
  );
};

const commentPost = (req, res) => {
  const { postId, userId, content } = req.body;

  if (!postId || !userId || !content) {
    return res
      .status(400)
      .json({ error: "Post ID, User ID, and content are required" });
  }

  connection.query(
    "INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)",
    [postId, userId, content],
    (err) => {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      res.json({ success: true });
    }
  );
};

const renderForum = (req, res) => {
  res.render("forum.ejs");
};

const renderApprovePosts = (req, res) => {
  res.render("approvePosts.ejs");
};

const getPendingPosts = (req, res) => {
  const { userId } = req.body;
  connection.query(
    'SELECT role FROM user WHERE id = ?',
    [userId],
    (err, results) => {
      if (
        err ||
        results.length === 0 ||
        results[0].role !== "admin"
      ) {
        return res
          .status(403)
          .json({ error: "Only admins can view pending posts" });
      }
      connection.query(
        `SELECT p.post_id, p.user_id, u.name AS user_name, p.content, p.image, p.created_at
         FROM posts p
         JOIN user u ON p.user_id = u.id
         WHERE p.status = 'pending'`,
        (err, results) => {
          if (err) {
            console.error("Error:", err);
            return res.status(500).json({ error: "Database query failed" });
          }
          res.json(results);
        }
      );
    }
  );
};

const approvePost = (req, res) => {
  const { postId, userId } = req.body;
  connection.query(
    'SELECT role FROM user WHERE id = ?',
    [userId],
    (err, results) => {
      if (
        err ||
        results.length === 0 ||
        results[0].role !== "admin"
      ) {
        return res.status(403).json({ error: "Only admins can approve posts" });
      }
      connection.query(
        "UPDATE posts SET status = 'approved' WHERE post_id = ?",
        [postId],
        (err) => {
          if (err) {
            console.error("Error updating post:", err);
            return res.status(500).json({ error: "Database query failed" });
          }
          console.log("Calling broadcastNewPost");
          global.broadcastNewPost(); // Sử dụng global
          res.json({ success: true });
        }
      );
    }
  );
};

const deletePost = (req, res) => {
  const { postId, userId } = req.body;
  connection.query(
    'SELECT role FROM user WHERE id = ?',
    [userId],
    (err, results) => {
      if (
        err ||
        results.length === 0 ||
        results[0].role !== "admin"
      ) {
        return res.status(403).json({ error: "Only admins can delete posts" });
      }
      connection.query(
        "SELECT image FROM posts WHERE post_id = ?",
        [postId],
        (err, results) => {
          if (err) {
            console.error("Error:", err);
            return res.status(500).json({ error: "Database query failed" });
          }
          const imagePath = results[0]?.image;
          connection.query(
            "DELETE FROM posts WHERE post_id = ?",
            [postId],
            (err) => {
              if (err) {
                console.error("Error:", err);
                return res.status(500).json({ error: "Database query failed" });
              }
              if (imagePath) {
                const fullPath = path.join(
                  __dirname,
                  "..",
                  "public",
                  imagePath
                );
                if (fs.existsSync(fullPath)) {
                  fs.unlinkSync(fullPath);
                  console.log("Deleted image:", fullPath);
                }
              }
              res.json({ success: true });
            }
          );
        }
      );
    }
  );
};

const rendertintuc1 = (req, res) => {
  res.render("tintuc1.ejs");
};

const rendertintuc2 = (req, res) => {
  res.render("tintuc2.ejs");
};

const rendertintuc3 = (req, res) => {
  res.render("tintuc3.ejs");
};

const getUserPosts = (req, res) => {
  const userId = req.query.userId;

  if (!userId) {
    return res.status(400).json({ error: "User ID is required" });
  }

  connection.query(
    `SELECT p.post_id, p.user_id, u.name AS user_name, p.content, p.image, p.created_at, p.status
     FROM posts p
     JOIN user u ON p.user_id = u.id
     WHERE p.user_id = ?`,
    [userId],
    (err, results) => {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      res.json(results);
    }
  );
};

const deleteUserPost = (req, res) => {
  const { postId, userId } = req.body;

  if (!postId || !userId) {
    return res.status(400).json({ error: "Post ID and User ID are required" });
  }

  connection.query(
    "SELECT user_id, image FROM posts WHERE post_id = ?",
    [postId],
    (err, postResults) => {
      if (err || postResults.length === 0) {
        console.error("Error:", err);
        return res.status(404).json({ error: "Post not found" });
      }

      const post = postResults[0];
      if (post.user_id !== parseInt(userId)) {
        return res
          .status(403)
          .json({ error: "You can only delete your own posts" });
      }

      connection.query(
        "DELETE FROM posts WHERE post_id = ?",
        [postId],
        (err) => {
          if (err) {
            console.error("Error:", err);
            return res.status(500).json({ error: "Database query failed" });
          }
          if (post.image) {
            const fullPath = path.join(__dirname, "..", "public", post.image);
            if (fs.existsSync(fullPath)) {
              fs.unlinkSync(fullPath);
              console.log("Deleted image:", fullPath);
            }
          }
          res.json({ success: true });
        }
      );
    }
  );
};

const uploadImage = async (req, res) => {
  const imageBuffer = req.file.buffer;
  if (!imageBuffer) {
    return res.status(400).json({ error: "No image uploaded" });
  }

  try {
    const formData = new FormData();
    formData.append("image", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    const aiUrl = process.env.AI_SERVICE_URL || "http://localhost:5000/detect";
    const response = await axios.post(
      aiUrl,
      formData,
      {
        headers: {
          ...formData.getHeaders(),
        },
      }
    );
    res.json(response.data);
  } catch (error) {
    console.error("Error calling Flask API:", error.message);
    res.status(500).json({ error: "Error processing image with AI" });
  }
};

module.exports = {
  getHomePage,
  renderHomePage,
  getSpeciesData,
  renderWildData,
  renderLogin,
  loginUser,
  registerUser,
  createPost,
  getAllPosts,
  getUserPosts,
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
  deleteUserPost,
  uploadImage,
};
