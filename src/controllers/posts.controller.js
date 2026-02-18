const getAllPosts = (req, res) => {
  const posts = [
    { id: 1, title: "Welcome to Blogify", author: "Admin" },
    { id: 2, title: "Why Controllers Matter", author: "Gayatri" },
    { id: 3, title: "Building Clean APIs", author: "You" }
  ];

  res.status(200).json({
    message: "Posts fetched successfully",
    count: posts.length,
    data: posts
  });
};

module.exports = {
  getAllPosts
};
