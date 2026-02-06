const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
    {
        commentText: { type: String, required: true },
        postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
        commenterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    },
    {
        timestamps: true,
        collection: 'comments',
    }
);

const Comment = mongoose.model('Comment', commentSchema);
module.exports = Comment;