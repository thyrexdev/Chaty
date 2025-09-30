import { Request, Response } from "express";
import Chat from "../models/Chat";

export const getOrCreateChat = async (req: Request, res: Response) => {
  try {
    const { recipientId, participantId } = req.body;
    const userId = (req.user as any)?.id || (req.user as any)?._id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const otherUser = recipientId || participantId;
    if (!otherUser) {
      return res.status(400).json({ message: "recipientId is required" });
    }

    let chat = await Chat.findOne({
      participants: { $all: [userId, otherUser], $size: 2 },
    });

    if (!chat) {
      chat = await Chat.create({ participants: [userId, otherUser] });
    }

    res.json({ data: chat });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Server error", error: (err as Error).message });
  }
};
