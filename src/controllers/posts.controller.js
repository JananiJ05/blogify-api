// Get all posts
exports.getAllPosts = (req, res) => {
  const posts = [
    { id: 1, title: "First Post" },
    { id: 2, title: "Second Post" }
  ];

  res.status(200).json({
    success: true,
    data: posts
  });
};

// Get post by ID
exports.getPostById = (req, res) => {
  const postId = parseInt(req.params.postId);

  const posts = [
    { id: 1, title: "First Post" },
    { id: 2, title: "Second Post" }
  ];

  const post = posts.find(p => p.id === postId);

  res.status(200).json({
    success: true,
    data: post
  });
};
