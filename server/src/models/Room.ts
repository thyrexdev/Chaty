import { Schema, model } from "mongoose";

const RoomSchema = new Schema({
  name: String,
  members: [{ type: String }] // userIds
}, { timestamps: true });

export default model("Room", RoomSchema);
