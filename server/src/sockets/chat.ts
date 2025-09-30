import { Server, Socket } from "socket.io";
import { pub } from "../redis";
import Message from "../models/Message";
import Chat from "../models/Chat";


export default function chatSocket(io: Server, socket: Socket) {

  socket.on("joinChat", (chatId) => {
    socket.join(chatId);
  });

  socket.on("sendMessage", async ({ chatId, text, sender }) => {
    const message = await Message.create({ chatId, sender, text });
    await Chat.findByIdAndUpdate(chatId, { lastMessage: message._id });

    pub.publish(`Chat:${chatId}`, JSON.stringify({ event: "new_message", payload: message }));

    io.to(chatId).emit("newMessage", message);
  });

  // socket.on("disconnect", () => {
  //   console.log("❌ User disconnected:", socket.id);
  // });

  // socket.on("disconnect", () => {
  //   console.log("user disconnected:", socket.id);
  // });
}



