
// Import the Post model to interact with posts in MongoDB
const Post = require("../models/Post");

// Import the User model to retrieve user information
const User = require("../models/User");

// Get all posts
const getPosts = async (req, res) => {
    try {
        // Retrieve all posts from MongoDB
        const posts = await Post.find();

        // Return the posts
        res.status(200).json(posts);

    } catch (error) {
        // Handle errors when retrieving posts
        res.status(500).json({
            message: "Error retrieving posts",
            error: error.message
        });
    }
};

// Create a new post
const createPost = async (req, res) => {
    try {
        // Get the caption and image URL from the request body
        const { caption, imageUrl } = req.body;

        // Get the authenticated user's ID from the JWT
        const userId = req.user.userId;

        // Find the user who is creating the post
        const user = await User.findById(userId);

        // Check whether the user exists
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Create the post and associate it with its owner
        const newPost = await Post.create({
            username: user.username,
            userId: user._id,
            caption,
            imageUrl
        });

        // Return the newly created post
        res.status(201).json(newPost);

    } catch (error) {
        // Handle errors during post creation
        res.status(500).json({
            message: "Error creating post",
            error: error.message
        });
    }
};

// Update an existing post
const updatePost = async (req, res) => {
    try {
        // Get the authenticated user's ID
        const userId = req.user.userId;

        // Only find and update a post belonging to this user
        const updatedPost = await Post.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: userId
            },
            {
                // Only allow the owner to change these fields
                $set: {
                    caption: req.body.caption,
                    imageUrl: req.body.imageUrl
                }
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        // Check whether the post exists and belongs to this user
        if (!updatedPost) {
            return res.status(404).json({
                message: "Post not found or you do not own this post"
            });
        }

        // Return the updated post
        res.status(200).json(updatedPost);

    } catch (error) {
        // Handle errors during post update
        res.status(500).json({
            message: "Error updating post",
            error: error.message
        });
    }
};

// Delete an existing post
const deletePost = async (req, res) => {
    try {
        // Get the authenticated user's ID
        const userId = req.user.userId;

        // Only find and delete a post belonging to this user
        const deletedPost = await Post.findOneAndDelete({
            _id: req.params.id,
            userId: userId
        });

        // Check whether the post exists and belongs to this user
        if (!deletedPost) {
            return res.status(404).json({
                message: "Post not found or you do not own this post"
            });
        }

        // Confirm successful deletion
        res.status(200).json({
            message: "Post deleted successfully"
        });

    } catch (error) {
        // Handle errors during post deletion
        res.status(500).json({
            message: "Error deleting post",
            error: error.message
        });
    }
};

// Like or unlike a post
const likePost = async (req, res) => {
    try {
        // Find the post using its ID
        const post = await Post.findById(req.params.id);

        // Check whether the post exists
        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Get the authenticated user's ID
        const userId = String(req.user.userId);

        // Check whether this user has already liked the post
        if (post.likedBy.includes(userId)) {

            // Remove the user's ID to unlike the post
            post.likedBy = post.likedBy.filter(
                (id) => id !== userId
            );

            // Decrease the like count
            post.likes -= 1;

        } else {

            // Add the user's ID to the likedBy array
            post.likedBy.push(userId);

            // Increase the like count
            post.likes += 1;
        }

        // Save the updated post
        await post.save();

        // Return the updated post
        res.status(200).json(post);

    } catch (error) {
        // Handle errors during liking
        res.status(500).json({
            message: "Error liking post",
            error: error.message
        });
    }
};

// Add a comment to a post
const addComment = async (req, res) => {
    try {
        // Get the comment text from the request body
        const { text } = req.body;

        // Get the authenticated user's ID
        const userId = String(req.user.userId);

        // Find the user who is commenting
        const user = await User.findById(userId);

        // Check whether the user exists
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Find the post receiving the comment
        const post = await Post.findById(req.params.id);

        // Check whether the post exists
        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Make sure the comment is not empty
        if (!text || typeof text !== "string" || !text.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty"
            });
        }

        // Add the comment using the authenticated user's information
        post.comments.push({
            userId,
            username: user.username,
            text: text.trim()
        });

        // Save the updated post
        await post.save();

        // Return the updated post
        res.status(201).json(post);

    } catch (error) {
        // Handle errors during comment creation
        res.status(500).json({
            message: "Error adding comment",
            error: error.message
        });
    }
};

// Export all controller functions
module.exports = {
    getPosts,
    createPost,
    updatePost,
    deletePost,
    likePost,
    addComment
};
