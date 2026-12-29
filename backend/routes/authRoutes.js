// Import Express
const express = require("express");

// Create router
const router = express.Router();

// Import User model
const User = require("../models/User");

// Import bcrypt for password hashing
const bcrypt = require("bcryptjs");

// Signup API
router.post("/signup", async (req, res) => {
    try {
        // Get user details and selected skills
        const {
            name,
            email,
            password,
            skillsToTeach,
            skillsToLearn
        } = req.body;

        // Check if email already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user with selected skills
        const user = new User({
            name,
            email,
            password: hashedPassword,
            skillsToTeach,
            skillsToLearn
        });

        // Save user in MongoDB
        await user.save();

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Login API
router.post("/login", async (req, res) => {
    try {
        // Get email and password
        const { email, password } = req.body;

        // Find user in MongoDB
        const user = await User.findOne({ email });

        // Check if user exists
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare password with hashed password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Send success response
        res.status(200).json({
            message: "Login successful"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Export router
module.exports = router;