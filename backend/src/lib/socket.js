import express from "express";
import bodyParser from "body-parser";
import { Server } from "socket.io";
import http from "http";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Configure body-parser with increased payload limits
app.use(bodyParser.json({ limit: "10mb" })); // Increase JSON payload limit to 10 MB
app.use(bodyParser.urlencoded({ limit: "10mb", extended: true })); // Increase URL-encoded payload limit to 10 MB

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      process.env.CLIENT_URL,
    ].filter(Boolean),
    credentials: true,
  },
});

// Function to get a receiver's socket ID by userId
export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}

// Used to store online users { userId: socketId }
const userSocketMap = {};

io.on("connection", (socket) => {
  console.log("A user connected", socket.id);

  // Extract userId from the connection handshake query
  const userId = socket.handshake.query.userId;

  if (userId) {
    userSocketMap[userId] = socket.id;
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  } else {
    console.error("Connection attempted without a userId.");
  }

  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.id);
    if (userId) {
      delete userSocketMap[userId];
      io.emit("getOnlineUsers", Object.keys(userSocketMap));
    }
  });
});

export { io, app, server };
