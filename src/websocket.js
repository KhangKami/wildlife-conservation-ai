// src/websocket.js
const WebSocket = require("ws");
const http = require("http");

const clients = new Set();

const setupWebSocket = (server) => {
  const wss = new WebSocket.Server({ server });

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

  return { broadcastNewPost };
};

module.exports = setupWebSocket;
