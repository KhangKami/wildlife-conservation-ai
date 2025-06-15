const WebSocket = require("ws");
const http = require("http");

const clients = new Set();

const setupWebSocket = (server) => {
  const wss = new WebSocket.Server({ server });

  wss.on("connection", (ws) => {
    console.log("New WebSocket connection established");
    clients.add(ws);

    ws.on("message", (message) => {
      try {
        const data = JSON.parse(message);
        if (data.type === "subscribe" && data.channel === "posts") {
          ws.channel = "posts";
          console.log("Client subscribed to posts channel");
        }
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    });

    ws.on("close", () => {
      console.log("WebSocket connection closed");
      clients.delete(ws);
    });
  });

  function broadcastNewPost() {
    console.log("Broadcasting new post to", clients.size, "clients");
    clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN && client.channel === "posts") {
        client.send(JSON.stringify({ type: "new_post" }));
      }
    });
  }

  return { broadcastNewPost };
};

module.exports = setupWebSocket;
