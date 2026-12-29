// Load environment variables
require("dotenv").config({ override: true });
// Import authentication routes
const authRoutes = require("./routes/authRoutes");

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

// Connect authentication routes to Express
app.use("/api/auth", authRoutes);
// Test API
app.get("/api/test", (req, res) => {
    res.json({ message: "SkillSwap API is working!" });
});

// Connect to MongoDB
connectDB();

// Use a different port to test the backend
const PORT = 5001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});