
// Import Mongoose to connect to MongoDB
const mongoose = require("mongoose");

// Import Node.js operating system module
const os = require("os");

// Import MongoMemoryServer for temporary test databases
const { MongoMemoryServer } = require("mongodb-memory-server");

// Store the temporary MongoDB server
let mongoServer;

// Start the temporary database and connect Mongoose
const startDatabase = async () => {
    console.log("Starting temporary MongoDB...");

    // Use a MongoDB version compatible with this Mac
    mongoServer = await MongoMemoryServer.create({
        binary: {
            version: "7.0.14"
        }
    });

    console.log("Temporary MongoDB started!");

    try {
        // Connect Mongoose and explicitly provide the OS runtime adapter
        await mongoose.connect(mongoServer.getUri(), {
            serverSelectionTimeoutMS: 5000,
            runtimeAdapters: {
                os: os
            }
        });

        console.log("Mongoose connected successfully!");

    } catch (error) {
        console.error("Mongoose connection failed:", error);
        throw error;
    }
};

// Clear all collections before each test
const clearDatabase = async () => {
    const collections = mongoose.connection.collections;

    await Promise.all(
        Object.values(collections).map((collection) =>
            collection.deleteMany({})
        )
    );
};

// Disconnect Mongoose and stop MongoDB
const stopDatabase = async () => {
    await mongoose.disconnect();

    if (mongoServer) {
        await mongoServer.stop();
    }
};

// Export database helper functions
module.exports = {
    startDatabase,
    clearDatabase,
    stopDatabase
};
