
// Import Mongoose to define our user schema
const mongoose = require("mongoose");

// Define the structure and validation rules for a user account
const userSchema = new mongoose.Schema({

    // Store the user's chosen username
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: [3, "Username must be at least 3 characters"],
        maxlength: [30, "Username cannot exceed 30 characters"]
    },

    // Store the user's email
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        maxlength: [254, "Email cannot exceed 254 characters"],
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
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
