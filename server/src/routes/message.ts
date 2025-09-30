import { Router } from "express";
import { sendMessage, getMessages } from "../controllers/message";
import {authMiddleware} from "../middlewares/auth";

const router = Router();

router.get("/:chatId", authMiddleware, getMessages);
router.post("/:chatId", authMiddleware, sendMessage);

export default router;
