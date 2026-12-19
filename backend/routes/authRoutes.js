
const express = require('express');
const router = express.Router();

const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/authMiddleware');

console.log('Auth Routes Loaded Successfully');

// Test Route
router.get('/test', (req, res) => {
    res.send('Auth Route Working Successfully!');
});

// Student Registration
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, mobile } = req.body;

        if (!name || !email || !password || !mobile) {
            return res.status(400).json({
                message: 'Please fill all required fields'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'Email already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            mobile: mobile.trim(),
            role: 'student'
        });

        await user.save();

        res.status(201).json({
            message: 'Registration successful'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Admin Registration
router.post('/admin/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Please fill all required fields'
            });
        }

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminEmail || !adminPassword) {
            return res.status(500).json({
                message: 'Admin credentials not configured'
            });
        }

        if (
            email.trim().toLowerCase() !== adminEmail.trim().toLowerCase() ||
            password !== adminPassword
        ) {
            return res.status(403).json({
                message: 'Invalid admin credentials'
            });
        }

        const existingUser = await User.findOne({
            email: adminEmail
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'Admin already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = new User({
            name,
            email: adminEmail,
            password: hashedPassword,
            role: 'admin'
        });

        await admin.save();

        res.status(201).json({
            message: 'Admin registration successful'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// User Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Please enter email and password'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(400).json({
                message: 'User not found'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: 'Invalid password'
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Protected Profile Route
router.get('/profile', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'Profile fetched successfully',
            user: user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
