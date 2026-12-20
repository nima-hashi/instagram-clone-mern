
// Import Mongoose to define our database schema
const mongoose = require("mongoose");

// Define the structure of an Instagram post
const postSchema = new mongoose.Schema({
    // Username of the person who created the post
    username: {
        type: String,
        required: true
    },

    // Text caption accompanying the post
    caption: {
        type: String,
        required: true
    },

    // URL pointing to the post's image
    imageUrl: {
        type: String,
        required: true
    },

    // Number of likes the post has received
    likes: {
        type: Number,
        default: 0
    },

    // Store the IDs of users who liked this post
    likedBy: {
        type: [String],
        default: []
    },

    // Store comments belonging to this post
    comments: [
        {
            // ID of the user who wrote the comment
            userId: {
                type: String,
                required: true
            },

            // Username displayed beside the comment
            username: {
                type: String,
                required: true
            },

            // Actual comment text
            text: {
                type: String,
                required: true
            },

            // Automatically record when the comment is created
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ]
});

// Create a Post model from our schema
const Post = mongoose.model("Post", postSchema);

// Export the model so controllers can use it
module.exports = Post;
