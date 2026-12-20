
// Import Mongoose to define our post schema
const mongoose = require("mongoose");

// Define the structure of an Instagram post
const postSchema = new mongoose.Schema({

    // Username of the person who created the post
    username: {
        type: String,
        required: true
    },

    // Store the ID of the user who created this post
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: function () {
            return this.isNew;
        }
    },

    // Text caption accompanying the post
    caption: {
        type: String,
        required: true
    },

    // URL pointing to the post image
    imageUrl: {
        type: String,
        required: true
    },

    // Number of likes the post has received
    likes: {
        type: Number,
        default: 0
    },

    // Store IDs of users who liked this post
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

            // Username of the person who commented
            username: {
                type: String,
                required: true
            },

            // Text of the comment
            text: {
                type: String,
                required: true
            },

            // Date and time the comment was created
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ]

}, { timestamps: true });

// Create a Post model from our schema
const Post = mongoose.model("Post", postSchema);

// Export the Post model so controllers can use it
module.exports = Post;
