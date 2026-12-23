
const express = require('express');
const router = express.Router();

const Submission = require('../models/Submission');
const User = require('../models/User');
const StudentData = require('../models/StudentData');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Get All Student Submissions (Admin Only)
router.get('/', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const submissions = await Submission.find()
            .sort({ submittedAt: -1 })
            .lean();

        res.status(200).json({
            message: 'Score reports fetched successfully',
            totalSubmissions: submissions.length,
            submissions
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Save Student Assignment Submission
router.post('/', authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== 'student') {
            return res.status(403).json({
                message: 'Only students can submit assessments'
            });
        }

        const {
            assessmentName,
            subject,
            score,
            totalQuestions
        } = req.body;

        if (
            !assessmentName ||
            !subject ||
            score === undefined ||
            totalQuestions === undefined
        ) {
            return res.status(400).json({
                message: 'Please provide all submission details'
            });
        }

        const numericScore = Number(score);
        const numericTotal = Number(totalQuestions);

        if (
            !Number.isInteger(numericScore) ||
            !Number.isInteger(numericTotal) ||
            numericTotal <= 0 ||
            numericScore < 0 ||
            numericScore > numericTotal
        ) {
            return res.status(400).json({
                message: 'Invalid score or total questions'
            });
        }

        const student = await User.findById(req.user.id)
            .select('name email role');

        if (!student || student.role !== 'student') {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        const percentage = Math.round(
            (numericScore / numericTotal) * 100
        );

        // Save Submission
        const submission = new Submission({
            studentId: student._id,
            studentName: student.name,
            studentEmail: student.email,
            assessmentName: assessmentName.trim(),
            subject: subject.trim(),
            score: numericScore,
            totalQuestions: numericTotal,
            percentage,
            status: 'Completed'
        });

        await submission.save();

        // Update Student Data
        const studentEmail = student.email.toLowerCase().trim();
        const studentName = student.name.trim();
        const actualAssessment = subject.trim();

        let studentRecord = await StudentData.findOne({
            email: studentEmail,
            assessmentName: actualAssessment
        });

        if (studentRecord) {
            studentRecord.name = studentName;
            studentRecord.assessmentStatus = 'Completed';

            await studentRecord.save();

        } else {
            const unassignedRecord = await StudentData.findOne({
                email: studentEmail,
                assessmentName: 'Not Assigned'
            });

            if (unassignedRecord) {
                unassignedRecord.name = studentName;
                unassignedRecord.assessmentName = actualAssessment;
                unassignedRecord.assessmentStatus = 'Completed';

                await unassignedRecord.save();

            } else {
                await StudentData.create({
                    name: studentName,
                    email: studentEmail,
                    assessmentName: actualAssessment,
                    assessmentStatus: 'Completed',
                    recordType: 'current'
                });
            }
        }

        res.status(201).json({
            message: 'Assessment submitted successfully and Student Data updated',
            submission
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
