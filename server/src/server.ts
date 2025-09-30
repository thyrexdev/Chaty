import http from "http";
import { Server } from "socket.io";
import app from "./app";
import chatSocket from "./sockets/chat";
import { sub } from "./redis";

const PORT = process.env.PORT || 4000;

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000", // Next.js
    methods: ["GET", "POST"],
    credentials: true 
  },
});

// listen for socket connections
io.on("connection", (socket) => {
  chatSocket(io, socket);
});

// redis sub
(async () => {
  await sub.psubscribe("Chat:*");
  sub.on("pmessage", (_, channel, message) => {
    const { event, payload } = JSON.parse(message);
    const roomId = channel.split(":")[1];
    io.to(roomId).emit(event, payload);
  });
})();

export default httpServer;
