
const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({

    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    studentName: {
        type: String,
        required: true
    },

    studentEmail: {
        type: String,
        required: true,
        lowercase: true
    },

    assessmentName: {
        type: String,
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    score: {
        type: Number,
        required: true,
        min: 0
    },

    totalQuestions: {
        type: Number,
        required: true,
        min: 1
    },

    percentage: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ['Completed'],
        default: 'Completed'
    },

    submittedAt: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);
