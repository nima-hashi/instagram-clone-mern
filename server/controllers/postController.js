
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
            { returnDocument: "after", runValidators: true }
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

// Controller function to like or unlike an existing post
const likePost = async (req, res) => {
    try {
        // Get the post ID from the URL
        const { id } = req.params;

        // Temporary user ID until we implement authentication
        const userId = "demo-user-1";

        // Find the post in MongoDB
        const post = await Post.findById(id);

        // Check if the post exists
        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Make sure likedBy exists
        post.likedBy = post.likedBy || [];

        // Check whether this user has already liked the post
        const alreadyLiked = post.likedBy.includes(userId);

        if (alreadyLiked) {
            // Remove the user's ID from the likedBy array
            post.likedBy = post.likedBy.filter(
                (likedUserId) => likedUserId !== userId
            );

            // Decrease the like count
            post.likes -= 1;

        } else {
            // Add the user's ID to the likedBy array
            post.likedBy.push(userId);

            // Increase the like count
            post.likes += 1;
        }

        // Save the updated post to MongoDB
        await post.save();

        // Return the updated post
        res.status(200).json(post);

    } catch (error) {
        // Handle errors if liking or unliking fails
        res.status(500).json({
            message: "Failed to toggle like",
            error: error.message
        });
    }
};

// Controller function to add a comment to a post
const addComment = async (req, res) => {
    try {
        // Get the post ID from the URL
        const { id } = req.params;

        // Get the comment information sent by the frontend
        const { username, text } = req.body;

        // Temporary user ID until we implement authentication
        const userId = "demo-user-1";

        // Find the post in MongoDB
        const post = await Post.findById(id);

        // Check whether the post exists
        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Check that the comment information was provided
        if (
            typeof username !== "string" ||
            !username.trim() ||
            typeof text !== "string" ||
            !text.trim()
        ) {
            return res.status(400).json({
                message: "Username and comment text are required"
            });
        }

        // Add the new comment to the post's comments array
        post.comments.push({
            userId,
            username: username.trim(),
            text: text.trim()
        });

        // Save the updated post in MongoDB
        await post.save();

        // Return the updated post, including its comments
        res.status(201).json(post);

    } catch (error) {
        // Handle errors if adding the comment fails
        res.status(500).json({
            message: "Failed to add comment",
            error: error.message
        });
    }
};

// Export all controller functions so routes can use them
module.exports = {
    getPosts,
    createPost,
    updatePost,
    deletePost,
    likePost,
    addComment
};
