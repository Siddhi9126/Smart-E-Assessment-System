
const express = require('express');
const router = express.Router();

const Assessment = require('../models/Assessment');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Get All Assessments - Admin and Student
router.get('/', authMiddleware, async (req, res) => {
    try {
        const assessments = await Assessment.find().sort({ createdAt: -1 });

        res.status(200).json({
            totalAssessments: assessments.length,
            assessments
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add Assessment - Admin Only
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { name, subject, duration } = req.body;

        if (!name || !subject || !duration || duration <= 0) {
            return res.status(400).json({
                message: 'Please fill all required fields'
            });
        }

        const assessment = new Assessment({
            name: name.trim(),
            subject,
            duration
        });

        await assessment.save();

        res.status(201).json({
            message: 'Assessment added successfully',
            assessment
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete Assessment - Admin Only
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const assessment = await Assessment.findByIdAndDelete(req.params.id);

        if (!assessment) {
            return res.status(404).json({
                message: 'Assessment not found'
            });
        }

        res.status(200).json({
            message: 'Assessment deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
