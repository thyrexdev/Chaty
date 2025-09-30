import { Router } from "express";
import { getOrCreateChat } from "../controllers/chat";
import {authMiddleware} from "../middlewares/auth";

const router = Router();

router.post("/", authMiddleware, getOrCreateChat);

export default router;
