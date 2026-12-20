
const express = require('express');
const router = express.Router();

const SampleStudent = require('../models/SampleStudent');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Get All Demo Students (Admin Only)
router.get('/', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const students = await SampleStudent.find()
            .sort({ createdAt: 1 });

        res.status(200).json({
            message: 'Student records fetched successfully',
            totalStudents: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
