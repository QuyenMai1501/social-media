const express = require("express");
const router = express.Router();

const { createUser } = require("../controllers/user");
const { createPost, getPosts } = require("../controllers/post");
const { createComment, getCommentsByPost } = require("../controllers/comment");

router.post("/users", createUser);
router.post("/posts", createPost);
router.get("/posts", getPosts);
router.post("/comments", createComment);
router.get("/comments/:postId", getCommentsByPost);

module.exports = router;
