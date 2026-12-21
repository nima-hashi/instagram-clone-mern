
// Import Mongoose to communicate with MongoDB
const mongoose = require("mongoose");

// Import our configured Express application
const app = require("./app");

// Define the port our server will listen on
const PORT = 5000;

// Create an asynchronous function to start our server
async function startServer() {
    try {
        // Make sure the MongoDB connection string exists
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not configured");
        }

        // Wait until MongoDB successfully connects
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        // Start Express after MongoDB connects
        app.listen(PORT, "127.0.0.1", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        // Handle errors if MongoDB connection fails
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

// Start the application
startServer();
