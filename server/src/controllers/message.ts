import { Request, Response } from "express";
import Message from "../models/Message";
import Chat from "../models/Chat";

export const getMessages = async (req: Request, res: Response) => {
  try {
    const { chatId } = req.params;
    const userId = req.user?.id.toString();
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const chat = await Chat.findOne({ _id: chatId, participants: userId });
    if (!chat) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    const messages = await Message.find({ chatId }).sort({ createdAt: 1 }).populate("sender", "username email")
    return res.status(200).json({ success: true, data: messages });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
};

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { chatId, text } = req.body;
    const userId = (req.user as any)?.id 
    const sender = userId
    console.log(`sender from message controller ${sender}`)
    if (!sender) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (!chatId || !text) {
      return res
        .status(400)
        .json({ success: false, message: "chatId and text are required" });
    }

    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res
        .status(404)
        .json({ success: false, message: "Chat not found" });
    }

    const message = await Message.create({ chatId, sender, text });

    chat.lastMessage = message._id;
    await chat.save();

    // broadcast message via socket.io
    req.io?.to(chatId.toString()).emit("newMessage", message);

    return res.status(201).json({ success: true, data: message });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: (err as Error).message,
    });
  }
};
