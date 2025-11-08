import mongoose from "mongoose";

export const postSchema = new mongoose.Schema({
  user: String,
  text: String,
});

export const Post = mongoose.model("Post", postSchema);
