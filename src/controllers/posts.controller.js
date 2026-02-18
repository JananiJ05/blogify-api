// src/controllers/posts.controller.js

// GET all posts
const getAllPosts = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "All posts fetched successfully"
  });
};

// CREATE a new post
const createPost = async (req, res) => {
  res.status(201).json({
    success: true,
    message: "Post created successfully"
  });
};

// GET a single post by ID
const getPostById = async (req, res) => {
  const postId = req.params.postId;

  res.status(200).json({
    success: true,
    data: {
      postId: postId
    }
  });
};

module.exports = {
  getAllPosts,
  createPost,
  getPostById
};
