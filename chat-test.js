
const { io } = require("socket.io-client");

const socket = io("http://localhost:5000");

socket.on("connect", () => {
  console.log("Connected to Chat Server!");

  socket.emit("chatMessage", "Hello! This is Tofik.");
});

socket.on("chatMessage", (data) => {
  console.log("New Message:", data);
});

socket.on("disconnect", () => {
  console.log("Disconnected from server");
});
