// src/config/configViewEngine.js
const path = require("path");
const express = require("express");

const configViewEngine = (app) => {
  // Cấu hình thư mục views sử dụng __dirname
  app.set("views", path.join(__dirname, "../views")); // Trỏ đến src/views
  app.set("view engine", "ejs");

  // Cấu hình thư mục static files
  app.use(express.static(path.join(__dirname, "../public")));
};

module.exports = configViewEngine;
