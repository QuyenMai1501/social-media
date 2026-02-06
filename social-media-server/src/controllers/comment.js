const CommentModel = require('../models/comment');
const mongoose = require('mongoose');
const UserModel = require('../models/user');
const PostModel = require('../models/post');

const createComment = async (req, res) => {
    try {
        const { commentText, postId, commenterId } = req.body;

        if (!mongoose.Types.ObjectId.isValid(commenterId)) {
            return res.status(400).json({ message: 'Invalid commenter ID' });
        }

        if (!mongoose.Types.ObjectId.isValid(postId)) {
            return res.status(400).json({ message: 'Invalid post ID' });
        }

        const isExists = await UserModel.findById(commenterId);
        if (!isExists) {
            return res.status(404).json({ message: 'Commenter not found' });
        }

        const postExists = await PostModel.findById(postId);
        if (!postExists) {
            return res.status(404).json({ message: 'Post not found' });
        }
        const newComment = new CommentModel({
            commentText,
            postId,
            commenterId,
        });
        const savedComment = await newComment.save();
        res.status(201).json({ message: 'Comment created successfully', comment: savedComment });

    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
}

const getCommentsByPost = async (req, res) => {
    try {
        const { postId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(postId)) {
            return res.status(400).json({ message: 'Invalid post ID' });
        }

        const comments = await CommentModel.find({ postId })
            .populate('commenterId', 'userFullName userEmail')
            .select('-__v -createdAt -updatedAt')
            .exec();

        res.status(200).json({ message: 'Comments fetched successfully', comments });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

module.exports = {
    createComment,
    getCommentsByPost,
};