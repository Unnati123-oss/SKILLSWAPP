// Import mongoose to connect with MongoDB
const mongoose = require("mongoose");

// Create an asynchronous function to connect to the database
const connectDB = async () => {
    try {
        // Connect to MongoDB using the connection string from .env
        await mongoose.connect(process.env.MONGO_URI);

        // Display success message
        console.log("MongoDB Connected");
    } catch (error) {
        // Display error if connection fails
        console.log("Database connection failed:", error.message);
    }
};

// Export the function to use in the server file
module.exports = connectDB;