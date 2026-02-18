const express = require("express");
const router = express.Router();
const postController = require("../controllers/posts.controller");

// Get all posts
router.get("/", postController.getAllPosts);

// Create a post
router.post("/", postController.createPost);

// Get a single post (dynamic)
router.get("/:postId", postController.getPostById);

module.exports = router;
