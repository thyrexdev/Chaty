import { Router } from "express";
import User from "../models/User";
import {authMiddleware} from "../middlewares/auth";

const router = Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const users = await User.find()
      .select("-password")
      .limit(limit);
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});


export default router;
