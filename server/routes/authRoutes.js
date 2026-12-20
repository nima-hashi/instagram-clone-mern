
// Import Express
const express = require("express");

// Import authentication controller functions
const { registerUser, loginUser } = require("../controllers/authController");

// Create a router for authentication-related requests
const router = express.Router();

// POST route to register a new user
router.post("/register", registerUser);

// POST route to log in an existing user
router.post("/login", loginUser);

// Export the router so index.js can use it
module.exports = router;
