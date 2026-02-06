const PostModel = require("../models/post");
const mongoose = require("mongoose");
const UserModel = require("../models/user");

const createPost = async (req, res) => {
  try {
    const { postTitle, postContent, authorId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(authorId)) {
      return res.status(400).json({ message: "Invalid author ID" });
    }

    const isExists = await UserModel.findById(authorId);
    if (!isExists) {
      return res.status(404).json({ message: "Author not found" });
    }

    const newPost = new PostModel({
      postTitle,
      postContent,
      authorId,
    });
    const savedPost = await newPost.save();
    res
      .status(201)
      .json({ message: "Post created successfully", post: savedPost });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

const getPosts = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  try {
    const posts = await PostModel.find()
      .skip((page - 1) * limit)
      .limit(limit)
      .select("-__v -createdAt -updatedAt")
      .populate("authorId", "userFullName userEmail")
      .exec();

    res.status(200).json({ message: "Posts fetched successfully", posts });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

module.exports = {
  createPost,
  getPosts,
};
