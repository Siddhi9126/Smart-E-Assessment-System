
const express = require('express');
const router = express.Router();

const StudentData = require('../models/StudentData');
const User = require('../models/User');
const Submission = require('../models/Submission');

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// Get All Student Data (Admin Only)
router.get('/', authMiddleware, adminMiddleware, async (req, res) => {
    try {
        console.log('NEW STUDENT DATA SYNC ROUTE EXECUTED');

        // Fetch existing submissions from THIS backend database
        const submissions = await Submission.find()
            .sort({ submittedAt: 1 })
            .lean();

        console.log('Local submissions found:', submissions.length);

        let updatedCount = 0;
        let createdCount = 0;

        // Synchronize Student Data using submissions
        for (const submission of submissions) {

            const email = submission.studentEmail
                ?.toLowerCase()
                .trim();

            const name = submission.studentName?.trim();
            const assessment = submission.subject?.trim();

            if (!email || !name || !assessment) {
                continue;
            }

            // Find an existing record for this student and assessment
            let studentRecord = await StudentData.findOne({
                email: email,
                assessmentName: assessment
            });

            if (studentRecord) {

                studentRecord.name = name;
                studentRecord.assessmentStatus = 'Completed';

                await studentRecord.save();
                updatedCount++;

            } else {

                // Find student's unassigned record
                const unassignedRecord = await StudentData.findOne({
                    email: email,
                    assessmentName: 'Not Assigned'
                });

                if (unassignedRecord) {

                    unassignedRecord.name = name;
                    unassignedRecord.assessmentName = assessment;
                    unassignedRecord.assessmentStatus = 'Completed';

                    await unassignedRecord.save();
                    updatedCount++;

                } else {

                    // Create a new assessment record
                    await StudentData.create({
                        name: name,
                        email: email,
                        assessmentName: assessment,
                        assessmentStatus: 'Completed',
                        recordType: 'current'
                    });

                    createdCount++;
                }
            }
        }

        // Fetch updated Student Data records
        const historicalRecords = await StudentData.find()
            .sort({ createdAt: 1 })
            .lean();

        // Fetch registered students
        const registeredStudents = await User.find({
            role: 'student'
        })
            .select('name email')
            .lean();

        const students = [...historicalRecords];

        const existingEmails = new Set(
            historicalRecords.map(student =>
                student.email.toLowerCase().trim()
            )
        );

        // Add registered students without StudentData records
        for (const user of registeredStudents) {

            const email = user.email.toLowerCase().trim();

            if (!existingEmails.has(email)) {

                students.push({
                    _id: user._id,
                    name: user.name,
                    email: email,
                    assessmentName: 'Not Assigned',
                    assessmentStatus: 'Not Started'
                });

                existingEmails.add(email);
            }
        }

        // Prevent cached responses
        res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
        res.set('Pragma', 'no-cache');
        res.set('Expires', '0');

        console.log('Student Data synchronization completed');
        console.log('Updated records:', updatedCount);
        console.log('Created records:', createdCount);

        res.status(200).json({
            message: 'Student data synchronization completed',
            totalStudents: students.length,
            totalSubmissions: submissions.length,
            updatedRecords: updatedCount,
            createdRecords: createdCount,
            students
        });

    } catch (error) {

        console.error('Student Data API Error:', error);

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
