const getAllPosts = (req, res) => {
  res.status(200).json({
    message: "Fetching all blog posts..."
  });
};

module.exports = {
  getAllPosts
};

