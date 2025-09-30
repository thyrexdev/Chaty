import dotenv from "dotenv";
import mongoose from "mongoose";
import httpServer from "./src/server";
import logger from "./src/utils/logger";

dotenv.config();

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI || "mongodb://localhost:27017/chat";

(async () => {
  await mongoose.connect(MONGO);
  httpServer.listen(PORT, () => {
    logger.info(`🚀 Server running at http://localhost:${PORT}`);
  });
})();
