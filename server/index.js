// Import CORS to allow requests from our React frontend
const cors = require("cors");

// Import Express to create our backend server
const express = require("express");

// Import Mongoose to communicate with MongoDB
const mongoose = require("mongoose");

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

// Use post routes for requests starting with /api/posts
app.use("/api/posts", postRoutes);

// Use authentication routes for requests starting with /api/auth
app.use("/api/auth", authRoutes);

// Define the port our server will listen on
const PORT = 5000;

// Health-check route to confirm the server is responding
app.get("/", (req, res) => {
    res.send("Instagram Clone API is running!");
});

// Test route to receive JSON data from the frontend
app.post("/api/test", (req, res) => {
    // Get the JSON data sent by the client
    const receivedData = req.body;

    // Send the received data back as a response
    res.json(receivedData);
});

// Create an asynchronous function to start our server
async function startServer() {
    try {
        // Wait until MongoDB successfully connects
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        // Start Express after MongoDB connects
        app.listen(PORT, "127.0.0.1", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        // Handle errors if MongoDB connection fails
        console.error("Failed to connect to MongoDB:", error);
    }
}

// Execute the function to start our application
startServer();