import { postModel } from "../../databse/model/posts.model.js";
import { userModel } from "../../databse/model/users.model.js";
import { commentsModel } from "../../databse/model/comments.model.js";
import { sequelize } from "../../databse/connection.js";
import { fn, col } from "sequelize";

// Define associations
postModel.belongsTo(userModel, { foreignKey: "userID", as: "user" });
postModel.hasMany(commentsModel, { foreignKey: "postID", as: "comments" });

// Q1 Create new Post (using new instance and save)
export const createPost = async (req, res) => {
  try {
    const { Title, Content, userID } = req.body;

    const post = new postModel({ Title, Content, userID });
    await post.save();

    res.json({ message: "Post created successfully." });
  } catch (error) {
    res.json({ message: "Error creating post", error: error.message });
  }
};

// Q2 Delete a post by its id (only the owner can delete)
export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { userID } = req.body;

    const post = await postModel.findByPk(postId);

    if (!post) {
      return res.json({ message: "Post not found." });
    }

    if (post.userID !== userID) {
      return res.json({ message: "You are not authorized to delete this post." });
    }

    await post.destroy();

    res.json({ message: "Post deleted." });
  } catch (error) {
    res.json({ message: "Error deleting post", error: error.message });
  }
};

// Q3 Retrieve all posts with user details and associated comments
// Post: id, title | User: id, name | Comments: id, content
export const getPostsDetails = async (req, res) => {
  try {
    const posts = await postModel.findAll({
      attributes: ["id", "Title"],
      include: [
        {
          model: userModel,
          as: "user",
          attributes: ["id", "name"],
        },
        {
          model: commentsModel,
          as: "comments",
          attributes: ["id", "Content"],
        },
      ],
    });

    res.json(posts);
  } catch (error) {
    res.json({ message: "Error fetching posts", error: error.message });
  }
};

// Q4 Retrieve all posts and count the number of comments associated with each post
export const getPostsCommentCount = async (req, res) => {
  try {
    const posts = await postModel.findAll({
      attributes: [
        "id",
        "Title",
        [fn("COUNT", col("comments.id")), "commentCount"],
      ],
      include: [
        {
          model: commentsModel,
          as: "comments",
          attributes: [],
        },
      ],
      group: ["Posts.id"],
      raw: true,
    });

    res.json(posts);
  } catch (error) {
    res.json({ message: "Error fetching posts", error: error.message });
  }
};
