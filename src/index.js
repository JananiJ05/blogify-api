const express = require("express");
const app = express();
const PORT = 3000;

// Import routes
const postsRoutes = require("./routes/posts.routes");

// Home route
app.get("/", (req, res) => {
  res.send("Blogify API is running!");
});

// Posts routes
app.use("/api/v1/posts", postsRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
