
// Import CORS to allow requests from our React frontend
const cors = require("cors");

// Import Express to create our backend application
const express = require("express");

// Import post routes
const postRoutes = require("./routes/postRoutes");

// Import authentication routes
const authRoutes = require("./routes/authRoutes");

// Load environment variables from our .env file
require("dotenv").config();

// Create our Express application
const app = express();

// Allow our React frontend to communicate with the backend
app.use(cors({ origin: "http://localhost:5173" }));

// Allow Express to read JSON data sent in requests
app.use(express.json());

// Health-check route to confirm the server is responding
app.get("/", (req, res) => {
    res.send("Instagram Clone API is running!");
});

// Use post routes for requests starting with /api/posts
app.use("/api/posts", postRoutes);

// Use authentication routes for requests starting with /api/auth
app.use("/api/auth", authRoutes);

// Export the application so Jest and other files can use it
module.exports = app;
