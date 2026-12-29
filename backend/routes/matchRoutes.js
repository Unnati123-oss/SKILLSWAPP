// Import Express
const express = require("express");

// Import User model
const User = require("../models/User");

// Create router
const router = express.Router();

// Find users who can teach the requested skill
router.get("/", async (req, res) => {
    try {
        // Get the skill from the query
        const { skill } = req.query;

        if (!skill || typeof skill !== "string") {
            return res.status(400).json({
                message: "Please provide a skill"
            });
        }

        // Find users who can teach this skill
        const matches = await User.find({
            skillsToTeach: skill
        }).select("name skillsToTeach skillsToLearn");

        // Return matching users
        res.status(200).json(matches);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Export router
module.exports = router;