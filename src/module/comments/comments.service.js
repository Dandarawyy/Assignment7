import { commentsModel } from "../../databse/model/comments.model.js";
import { userModel } from "../../databse/model/users.model.js";
import { postModel } from "../../databse/model/posts.model.js";
import { Op } from "sequelize";

// Associations
commentsModel.belongsTo(userModel, { foreignKey: "userID", as: "user" });
commentsModel.belongsTo(postModel, { foreignKey: "postID", as: "post" });

// Q1 Create a bulk of Comments
export const createBulkComments = async (req, res) => {
  try {
    const { comments } = req.body;

    await commentsModel.bulkCreate(comments);

    res.json({ message: "comments created." });
  } catch (error) {
    res.json({ message: "Error creating comments", error: error.message });
  }
};

// Q2 Update content of a comment by its ID (only owner can update)
export const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    const comment = await commentsModel.findByPk(commentId);

    if (!comment) {
      return res.json({ message: "comment not found." });
    }

    if (comment.userID !== userId) {
      return res.json({ message: "You are not authorized to update this comment." });
    }

    comment.Content = content;
    await comment.save();

    res.json({ message: "Comment updated." });
  } catch (error) {
    res.json({ message: "Error updating comment", error: error.message });
  }
};

// Q3 Find a comment for a specific post, user, and content. If exists return it, otherwise create new
export const findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    const [comment, created] = await commentsModel.findOrCreate({
      where: { postID: postId, userID: userId, Content: content },
      defaults: { postID: postId, userID: userId, Content: content },
    });

    res.json({ comment, created });
  } catch (error) {
    res.json({ message: "Error finding or creating comment", error: error.message });
  }
};

// Q4 Retrieve all comments that contain a specific word and return count (use findAndCountAll)
export const searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    const result = await commentsModel.findAndCountAll({
      where: {
        Content: { [Op.like]: `%${word}%` },
      },
    });

    if (result.count === 0) {
      return res.json({ message: "no comments found." });
    }

    res.json({ count: result.count, comments: result.rows });
  } catch (error) {
    res.json({ message: "Error searching comments", error: error.message });
  }
};

// Q5 Retrieve the 3 most recent comments for a specific post, ordered by creation date
export const getNewestComments = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await commentsModel.findAll({
      where: { postID: postId },
      order: [["created_at", "DESC"]],
      limit: 3,
      attributes: ["id", "Content", "created_at"],
    });

    res.json(comments);
  } catch (error) {
    res.json({ message: "Error fetching comments", error: error.message });
  }
};

// Q6 Get Specific Comment By PK with User and Post Information
export const getCommentDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await commentsModel.findByPk(id, {
      include: [
        {
          model: userModel,
          as: "user",
          attributes: ["id", "name", "email"],
        },
        {
          model: postModel,
          as: "post",
          attributes: ["id", "Title", "Content"],
        },
      ],
    });

    if (!comment) {
      return res.json({ message: "no comment found" });
    }

    res.json(comment);
  } catch (error) {
    res.json({ message: "Error fetching comment", error: error.message });
  }
};
