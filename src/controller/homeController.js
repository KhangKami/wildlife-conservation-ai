const connection = require("../config/database");
const WebSocket = require("ws");
const fs = require("fs");
const path = require("path");
const axios = require("axios");
const FormData = require("form-data");

const wss = new WebSocket.Server({ port: 3001 });
const clients = new Set();

wss.on("connection", (ws) => {
  clients.add(ws);
  ws.on("message", (message) => {
    const data = JSON.parse(message);
    if (data.type === "subscribe" && data.channel === "posts") {
      ws.channel = "posts";
    }
  });
  ws.on("close", () => {
    clients.delete(ws);
  });
});

function broadcastNewPost() {
  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN && client.channel === "posts") {
      client.send(JSON.stringify({ type: "new_post" }));
    }
  });
}

const getHomePage = (req, res) => {
  connection.query("SELECT * FROM user;", function (err, results) {
    let users = results;
    console.log(">>result: ", results);
    res.send(JSON.stringify(users));
  });
};

const renderHomePage = (req, res) => {
  res.render("homePage.ejs");
};

const getSpeciesData = (req, res) => {
  connection.query("SELECT * FROM animalInformation;", function (err, results) {
    if (err) {
      console.error("Error:", err);
      return res.status(500).json({ error: "Database query failed" });
    }
    const species = results.map((item) => ({
      ...item,
      provinces: JSON.parse(item.provinces),
    }));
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
  connection.query(
    "SELECT id, name, role FROM user WHERE name = ? AND password = ?",
    [username, password],
    function (err, results) {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      if (results.length > 0) {
        res.json({
          success: true,
          username: results[0].name,
          role: results[0].role,
          userId: results[0].id,
        });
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
    "SELECT * FROM user WHERE name = ? OR email = ?",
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
    "INSERT INTO posts (user_id, content, image, status) VALUES (?, ?, ?, 'pending')",
    [userId, content, image],
    function (err, results) {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      res.json({ success: true, postId: results.insertId });
    }
  );
};

const getAllPosts = (req, res) => {
  connection.query(
    `SELECT p.post_id, p.user_id, u.name AS user_name, p.content, p.image, p.created_at, p.status
     FROM posts p
     JOIN user u ON p.user_id = u.id
     WHERE p.status = 'approved'`,
    function (err, results) {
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
      let comments;
      if (typeof commentsData === "string") {
        try {
          comments = JSON.parse(commentsData);
        } catch (parseError) {
          console.error("Error parsing comments JSON:", parseError);
          comments = [];
        }
      } else {
        comments = commentsData || [];
      }

      res.json({
        count: results[0].count,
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
    "SELECT role FROM user WHERE id = ?",
    [userId],
    (err, results) => {
      if (err || results.length === 0 || results[0].role !== "admin") {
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
    "SELECT role FROM user WHERE id = ?",
    [userId],
    (err, results) => {
      if (err || results.length === 0 || results[0].role !== "admin") {
        return res.status(403).json({ error: "Only admins can approve posts" });
      }
      connection.query(
        "UPDATE posts SET status = 'approved' WHERE post_id = ?",
        [postId],
        (err) => {
          if (err) {
            console.error("Error:", err);
            return res.status(500).json({ error: "Database query failed" });
          }
          broadcastNewPost();
          res.json({ success: true });
        }
      );
    }
  );
};

const deletePost = (req, res) => {
  const { postId, userId } = req.body;
  connection.query(
    "SELECT role FROM user WHERE id = ?",
    [userId],
    (err, results) => {
      if (err || results.length === 0 || results[0].role !== "admin") {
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

// Hàm mới: Lấy bài đăng của người dùng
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
    function (err, results) {
      if (err) {
        console.error("Error:", err);
        return res.status(500).json({ error: "Database query failed" });
      }
      res.json(results);
    }
  );
};

// Hàm mới: Xóa bài đăng của người dùng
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

//ham xu ly anh gui ve server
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

    const response = await axios.post(
      "http://localhost:5000/detect",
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
