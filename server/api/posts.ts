import { verifyAuth } from "../utils/auth";
import { getDbConnection } from "../lib/mongoose";
import { Post } from "../schemas/post";

export default defineEventHandler(async (event) => {
  const session = await verifyAuth(event);
  if (!session) {
    return {
      statusCode: 401,
      body: { message: "Unauthorized" },
    };
  }

  await getDbConnection();

  const posts = await Post.find();

  return {
    statusCode: 200,
    posts: posts.map((_) => ({ user: _.user, text: _.text })),
  };
});
