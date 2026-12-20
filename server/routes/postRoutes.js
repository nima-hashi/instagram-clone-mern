// Import Express
const express = require("express");

// Import controller functions
const { getPosts, createPost, updatePost, deletePost, likePost, addComment} = require("../controllers/postController");

// Import authentication middleware to protect routes
const protect = require("../middleware/authMiddleware");

// Create a router to define post-related routes
const router = express.Router();

// GET route to retrieve all posts
router.get("/", getPosts);

// Only authenticated users can create posts
router.post("/", protect, createPost);

// PUT route to like an existing post
router.put("/:id/like", likePost);

// POST route to add a comment to an existing post
router.post("/:id/comments", addComment);

// PUT route to update an existing post
router.put("/:id", updatePost);

// DELETE route to delete an existing post
router.delete("/:id", deletePost);

// Export the router so index.js can use it
module.exports = router;