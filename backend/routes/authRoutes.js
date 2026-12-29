// Import Express
const express = require("express");
const router = express.Router();

// Import User model
const User = require("../models/User");

// Import bcrypt
const bcrypt = require("bcryptjs");

// Import email service
const nodemailer = require("nodemailer");

// Import random OTP generator
const crypto = require("crypto");

// Temporary OTP storage
const otpStore = new Map();

// Signup API
router.post("/signup", async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            skillsToTeach,
            skillsToLearn
        } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
            skillsToTeach,
            skillsToLearn
        });

        await user.save();

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Signup failed"
        });
    }
});

// Login API
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        res.status(200).json({
            message: "Login successful"
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed"
        });
    }
});

// Forgot Password - Send OTP API
router.post("/forgot-password", async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(200).json({
                message: "If registered, an OTP will be sent"
            });
        }

        // Generate 6-digit OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // Configure Gmail
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Send OTP to user's email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "SkillSwap Password Reset OTP",
            text: `Your SkillSwap OTP is ${otp}. It expires in 5 minutes.`
        });

        // Store OTP temporarily
        otpStore.set(email, {
            otp,
            expiresAt: Date.now() + 5 * 60 * 1000,
            attempts: 0
        });

        res.status(200).json({
            message: "If registered, an OTP will be sent"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to send OTP"
        });
    }
});

// Reset Password API
router.post("/reset-password", async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;

        const record = otpStore.get(email);

        if (!record || Date.now() > record.expiresAt) {
            otpStore.delete(email);

            return res.status(400).json({
                message: "OTP expired. Request a new OTP."
            });
        }

        if (record.attempts >= 5) {
            otpStore.delete(email);

            return res.status(400).json({
                message: "Too many attempts. Request a new OTP."
            });
        }

        record.attempts++;

        if (record.otp !== String(otp)) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        if (typeof newPassword !== "string" || newPassword.length < 8) {
            return res.status(400).json({
                message: "Password must have at least 8 characters"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await User.updateOne(
            { email },
            { password: hashedPassword }
        );

        otpStore.delete(email);

        res.status(200).json({
            message: "Password reset successful"
        });

    } catch (error) {
        res.status(500).json({
            message: "Password reset failed"
        });
    }
});

// Export router
module.exports = router;