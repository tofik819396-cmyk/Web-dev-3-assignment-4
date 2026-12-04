
require("dotenv").config();

const express = require("express");
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("userActivity", (data) => {
  console.log("User Activity:", data);
});
const http = require("http");
const { Server } = require("socket.io");
const { connectDB } = require("./config/db");
const authRoutes = require("./routes/auth");
const notesRoutes = require("./routes/notes");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Secure Connect Platform API is Running!");
});

app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

// Real-time chat
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  eventEmitter.emit("userActivity", "A user connected");

  socket.on("chatMessage", (message) => {
    io.emit("chatMessage", {
      message,
      time: new Date()
    });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

async function startServer() {
  await connectDB();

  const PORT = process.env.PORT || 5000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
}

startServer();
