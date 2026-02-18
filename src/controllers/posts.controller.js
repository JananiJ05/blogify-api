// src/controllers/posts.controller.js

const getAllPosts = async (req, res) => {
  res.status(200).json({
    message: "Fetching all posts"
  });
};

const createPost = async (req, res) => {
  res.status(201).json({
    message: "Post created successfully"
  });
};

// NEW CONTROLLER
const getPostById = async (req, res) => {
  const postId = req.params.postId;

  res.status(200).json({
    message: "Fetching data for post with ID: " + postId
  });
};

module.exports = {
  getAllPosts,
  createPost,
  getPostById
};

