import { UserPayload } from "../user";

declare global {
  namespace Express {
    interface Request {
      io?: SocketIOServer;
      user?: { id: string };
    }
  }
}
