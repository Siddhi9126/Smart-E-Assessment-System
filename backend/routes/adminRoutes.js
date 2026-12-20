const express = require('express');
const router = express.Router();

const User = require('../models/User');
const Certificate = require('../models/Certificate');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Admin Dashboard
router.get('/dashboard', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const totalStudents = await User.countDocuments({ role: 'student' });
        const totalAdmins = await User.countDocuments({ role: 'admin' });

        res.status(200).json({
            message: 'Admin dashboard data fetched successfully',
            stats: {
                totalStudents,
                totalAdmins
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Students
router.get('/students', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const students = await User.find({ role: 'student' }).select('-password');

        res.status(200).json({
            message: 'Students fetched successfully',
            totalStudents: students.length,
            students
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Certificate Details
router.get('/certificates', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const certificates = await Certificate.find().sort({ issueDate: -1 });

        res.status(200).json({
            message: 'Certificate details fetched successfully',
            totalCertificates: certificates.length,
            certificates
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;