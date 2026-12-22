// Load environment variables
require("dotenv").config({ override: true });

// Import Express and CORS
const express = require("express");
const cors = require("cors");

// Import database connection
const connectDB = require("./config/db");

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/api/test", (req, res) => {
    res.json({ message: "SkillSwap API is working!" });
});

// Connect to MongoDB
connectDB();

// Start backend server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});