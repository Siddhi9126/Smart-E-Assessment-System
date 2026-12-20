
const express = require('express');
const router = express.Router();

const StudentData = require('../models/StudentData');
const User = require('../models/User');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Get All Student Data (Admin Only)
router.get('/', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        // Fetch Historical Student Records
        const historicalRecords = await StudentData.find()
            .sort({ createdAt: 1 })
            .lean();

        // Fetch All Registered Students
        const registeredStudents = await User.find({
            role: 'student'
        })
        .select('name email')
        .lean();

        // Store Historical Records
        const students = [...historicalRecords];

        // Existing Email Check
        const existingEmails = new Set(
            historicalRecords.map(student =>
                student.email.toLowerCase()
            )
        );

        // Add New Registered Students
        for (const user of registeredStudents) {

            const email = user.email.toLowerCase();

            if (!existingEmails.has(email)) {

                students.push({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    assessmentName: 'Not Assigned',
                    assessmentStatus: 'Not Started'
                });

                existingEmails.add(email);
            }
        }

        res.status(200).json({
            message: 'Student data fetched successfully',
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
