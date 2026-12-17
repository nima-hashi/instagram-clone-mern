// Import the Post model to interact with MongoDB
const Post = require("../models/Post");

// Controller function to retrieve all posts
const getPosts = async (req, res) => {
    try {
        // Find all posts in the MongoDB collection
        const posts = await Post.find();

        // Send the retrieved posts back as JSON
        res.status(200).json(posts);

    } catch (error) {
        // Handle errors if retrieving posts fails
        res.status(500).json({
            message: "Failed to retrieve posts",
            error: error.message
        });
    }
};

// Controller function to create a new post
const createPost = async (req, res) => {
    try {
        // Get post information sent by the client
        const { username, caption, imageUrl } = req.body;

        // Create a new post document in MongoDB
        const newPost = await Post.create({
            username,
            caption,
            imageUrl
        });

        // Return the newly created post
        res.status(201).json(newPost);

    } catch (error) {
        // Handle errors if creating the post fails
        res.status(500).json({
            message: "Failed to create post",
            error: error.message
        });
    }
};

// Controller function to update an existing post
const updatePost = async (req, res) => {
    try {
        // Get the post ID from the URL
        const { id } = req.params;

        // Find the post and update it with the new information
        const updatedPost = await Post.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        // Check if the post exists
        if (!updatedPost) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Return the updated post
        res.status(200).json(updatedPost);

    } catch (error) {
        // Handle errors if updating the post fails
        res.status(500).json({
            message: "Failed to update post",
            error: error.message
        });
    }
};

// Controller function to delete an existing post
const deletePost = async (req, res) => {
    try {
        // Get the post ID from the URL
        const { id } = req.params;

        // Find the post and delete it from MongoDB
        const deletedPost = await Post.findByIdAndDelete(id);

        // Check if the post exists
        if (!deletedPost) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Confirm that the post was deleted
        res.status(200).json({
            message: "Post deleted successfully"
        });

    } catch (error) {
        // Handle errors if deleting the post fails
        res.status(500).json({
            message: "Failed to delete post",
            error: error.message
        });
    }
};

// Controller function to like an existing post
const likePost = async (req, res) => {
    try {
        // Get the post ID from the URL
        const { id } = req.params;

        // Increase the post's like count by 1
        const updatedPost = await Post.findByIdAndUpdate(
            id,
            { $inc: { likes: 1 } },
            { new: true }
        );

        // Check if the post exists
        if (!updatedPost) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Return the updated post
        res.status(200).json(updatedPost);

    } catch (error) {
        // Handle errors if liking the post fails
        res.status(500).json({
            message: "Failed to like post",
            error: error.message
        });
    }
};

// Export all controller functions
module.exports = { getPosts, createPost, updatePost, deletePost, likePost};