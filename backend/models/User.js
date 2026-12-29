// Import mongoose to work with MongoDB
const mongoose = require("mongoose");



// Create a schema to define the user data structure
const userSchema = new mongoose.Schema({

    // User's full name
    name: {
        type: String,
        required: true
    },

    // User's unique email address
    email: {
        type: String,
        required: true,
        unique: true
    },

    // User's password
    password: {
        type: String,
        required: true
    },

    // Skills the user can teach
    skillsToTeach: [String],

    // Skills the user wants to learn
    skillsToLearn: [String]

}, { timestamps: true }); // Automatically add creation and update dates

// Export the User model to use it in other files
module.exports = mongoose.model("User", userSchema);