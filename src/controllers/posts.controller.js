// GET all posts
const getAllPosts = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: {
        message: "All posts fetched successfully"
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: {
        message: "Internal Server Error"
      }
    });
  }
};

// CREATE post
const createPost = async (req, res) => {
  try {
    res.status(201).json({
      success: true,
      data: {
        message: "Post created successfully"
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: {
        message: "Internal Server Error"
      }
    });
  }
};

// GET single post by ID
const getPostById = async (req, res) => {
  try {
    const postId = req.params.postId;

    res.status(200).json({
      success: true,
      data: {
        postId: postId
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: {
        message: "Internal Server Error"
      }
    });
  }
};

module.exports = {
  getAllPosts,
  createPost,
  getPostById
};
