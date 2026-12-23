
const express = require('express');
const router = express.Router();

const Feedback = require('../models/Feedback');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Get All Feedback Details
router.get('/', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const feedbacks = await Feedback.find().sort({ _id: 1 });

        res.status(200).json({
            message: 'Feedback details fetched successfully',
            totalFeedback: feedbacks.length,
            feedbacks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
