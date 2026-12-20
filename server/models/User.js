
 // Import Mongoose to define our user schema
const mongoose = require("mongoose");

// Define the structure of a user account
const userSchema = new mongoose.Schema({

    // Store the user's chosen username
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    // Store the user's email address
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // Store the hashed password, never the original password
    password: {
        type: String,
        required: true
    }

}, { timestamps: true });

// Create a User model from our schema
const User = mongoose.model("User", userSchema);

// Export the User model so controllers can use it
module.exports = User;
