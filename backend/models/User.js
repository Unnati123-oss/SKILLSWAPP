// Import mongoose
const mongoose = require("mongoose");

// Define the structure of user data
const userSchema = new mongoose.Schema({

    // User's name
    name: {
        type: String,
        required: true,
        trim: true
    },

    // User's email
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // User's password (we will hash it before saving)
    password: {
        type: String,
        required: true
    }

// Automatically store creation and update time
}, { timestamps: true });

// Export the User model
module.exports = mongoose.model("User", userSchema);